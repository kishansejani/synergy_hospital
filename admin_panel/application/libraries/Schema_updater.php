<?php
defined('BASEPATH') OR exit('No direct script access allowed');

/**
 * Small, idempotent schema updater.
 *
 * The first request after deployment adds the columns / tables needed by the 2026-10 "Synergy
 * Updates" change set (doctor availability + social links, user wise rights, site settings).
 * Every step checks for existence first, so it is safe to run more than once. The same SQL is
 * available as a stand-alone file: database_updates/2026_10_synergy_updates.sql
 */
class Schema_updater
{
    const VERSION = 3;

    /** @var CI_Controller */
    protected $CI;

    public function __construct()
    {
        $this->CI =& get_instance();
    }

    public function ensure()
    {
        static $done = FALSE;
        if ($done) {
            return;
        }
        $done = TRUE;

        $db = $this->CI->db;
        $old_debug = $db->db_debug;
        $db->db_debug = FALSE;

        try {
            $db->query("CREATE TABLE IF NOT EXISTS `app_schema_version` (`version` int NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
            $row = $db->query("SELECT MAX(`version`) AS v FROM `app_schema_version`")->row();
            $current = ($row && $row->v !== NULL) ? (int) $row->v : 0;

            if ($current < self::VERSION) {
                if ($current < 1) { $this->migrate_v1(); }
                if ($current < 2) { $this->migrate_v2(); }
                if ($current < 3) { $this->migrate_v3(); }
                $db->query("DELETE FROM `app_schema_version`");
                $db->query("INSERT INTO `app_schema_version` (`version`) VALUES (" . (int) self::VERSION . ")");
            }
        } catch (Exception $e) {
            log_message('error', 'Schema_updater: ' . $e->getMessage());
        }

        $db->db_debug = $old_debug;
    }

    protected function has_column($table, $column)
    {
        $q = $this->CI->db->query("SHOW COLUMNS FROM `{$table}` LIKE " . $this->CI->db->escape($column));
        return $q && $q->num_rows() > 0;
    }

    protected function add_column($table, $column, $definition)
    {
        if (!$this->has_column($table, $column)) {
            $this->CI->db->query("ALTER TABLE `{$table}` ADD COLUMN `{$column}` {$definition}");
        }
    }

    protected function migrate_v1()
    {
        $db = $this->CI->db;

        // ---- Doctors: availability + 4 social links ------------------------------------------
        $this->add_column('doc_profile', 'is_available', "enum('1','0') NOT NULL DEFAULT '1' COMMENT '1 = available for appointments, 0 = on leave / not available'");
        $this->add_column('doc_profile', 'facebook_url',  "varchar(500) DEFAULT NULL");
        $this->add_column('doc_profile', 'instagram_url', "varchar(500) DEFAULT NULL");
        $this->add_column('doc_profile', 'twitter_url',   "varchar(500) DEFAULT NULL");
        $this->add_column('doc_profile', 'linkedin_url',  "varchar(500) DEFAULT NULL");

        // ---- Users: role + permissions -------------------------------------------------------
        $just_created_role = !$this->has_column('users', 'role');
        $this->add_column('users', 'role', "varchar(20) NOT NULL DEFAULT 'staff' COMMENT 'admin = full access + user management, staff = only assigned modules'");

        $db->query("CREATE TABLE IF NOT EXISTS `user_permissions` (
            `id` int NOT NULL AUTO_INCREMENT,
            `user_id` int NOT NULL,
            `module_key` varchar(60) NOT NULL,
            PRIMARY KEY (`id`),
            UNIQUE KEY `uq_user_module` (`user_id`,`module_key`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

        if ($just_created_role) {
            // Keep today's behaviour: users 1 & 2 = full access, user 3 (career@...) = Career + Apply Job only
            $db->query("UPDATE `users` SET `role`='admin' WHERE `id` IN (1,2)");
            $db->query("INSERT IGNORE INTO `user_permissions` (`user_id`,`module_key`) SELECT `id`, 'career' FROM `users` WHERE `id`=3");
            $db->query("INSERT IGNORE INTO `user_permissions` (`user_id`,`module_key`) SELECT `id`, 'apply_job' FROM `users` WHERE `id`=3");
        }

        // ---- Site settings (key / value) -----------------------------------------------------
        $db->query("CREATE TABLE IF NOT EXISTS `site_settings` (
            `setting_key` varchar(60) NOT NULL,
            `setting_value` text,
            `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (`setting_key`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
        $db->query("INSERT IGNORE INTO `site_settings` (`setting_key`,`setting_value`) VALUES ('appointment_note','')");
    }

    /** v2: separate rights per module - view (list), create, edit, delete */
    protected function migrate_v2()
    {
        foreach (array('can_view', 'can_add', 'can_edit', 'can_delete') as $c) {
            // existing rows keep the old behaviour (= full access to the ticked modules)
            $this->add_column('user_permissions', $c, "tinyint(1) NOT NULL DEFAULT 1");
        }
    }

    /** v3: dynamic roles - roles + role_permissions tables (seeded from the factory presets once) */
    protected function migrate_v3()
    {
        $db = $this->CI->db;
        $this->CI->load->helper('permission');

        $db->query("ALTER TABLE `users` MODIFY `role` varchar(50) NOT NULL DEFAULT 'staff'");

        $db->query("CREATE TABLE IF NOT EXISTS `roles` (
            `id` int NOT NULL AUTO_INCREMENT,
            `role_key` varchar(50) NOT NULL,
            `label` varchar(100) NOT NULL,
            `description` varchar(255) DEFAULT NULL,
            `is_system` tinyint(1) NOT NULL DEFAULT 0 COMMENT '1 = admin / custom, cannot be deleted',
            `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (`id`),
            UNIQUE KEY `uq_role_key` (`role_key`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

        $db->query("CREATE TABLE IF NOT EXISTS `role_permissions` (
            `id` int NOT NULL AUTO_INCREMENT,
            `role_key` varchar(50) NOT NULL,
            `module_key` varchar(60) NOT NULL,
            `can_view` tinyint(1) NOT NULL DEFAULT 0,
            `can_add` tinyint(1) NOT NULL DEFAULT 0,
            `can_edit` tinyint(1) NOT NULL DEFAULT 0,
            `can_delete` tinyint(1) NOT NULL DEFAULT 0,
            PRIMARY KEY (`id`),
            UNIQUE KEY `uq_role_module` (`role_key`,`module_key`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

        $cnt = $db->query("SELECT COUNT(*) AS c FROM `roles`")->row();
        if ($cnt && (int) $cnt->c === 0) {
            foreach (permission_default_roles() as $key => $r) {
                $is_system = in_array($key, array('admin', 'staff'), TRUE) ? 1 : 0;
                $db->query("INSERT IGNORE INTO `roles` (`role_key`,`label`,`description`,`is_system`) VALUES (?,?,?,?)", array($key, $r[0], $r[1], $is_system));
                if ($key === 'admin') { continue; }
                foreach (permission_expand_preset($r[2]) as $mk => $rights) {
                    $db->query(
                        "INSERT IGNORE INTO `role_permissions` (`role_key`,`module_key`,`can_view`,`can_add`,`can_edit`,`can_delete`) VALUES (?,?,?,?,?,?)",
                        array($key, $mk, !empty($rights['view']) ? 1 : 0, !empty($rights['add']) ? 1 : 0, !empty($rights['edit']) ? 1 : 0, !empty($rights['delete']) ? 1 : 0)
                    );
                }
            }
        }
    }
}

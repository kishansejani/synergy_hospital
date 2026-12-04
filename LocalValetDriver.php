<?php

/**
 * Herd mate local driver: /admin_panel => CodeIgniter 3, /assets => shared files,
 * baki badhu => React build (synergy_react/dist).
 */
class LocalValetDriver extends \Valet\Drivers\BasicValetDriver
{
    public function serves(string $sitePath, string $siteName, string $uri): bool
    {
        return true;
    }

    public function isStaticFile(string $sitePath, string $siteName, string $uri)
    {
        // Private folders kyarey web par serve na karva
        if (preg_match('#^/(database|_backup_original|\.git)(/|$)#i', $uri)
            || preg_match('#^/admin_panel/(application|system)(/|$)#i', $uri)
            || preg_match('#\.(php|sql|log|zip|txt)$|/(error_log$|\.)#i', $uri)) {
            return false;
        }

        foreach ([$sitePath . $uri, $sitePath . '/synergy_react/dist-local' . $uri] as $file) {
            if (is_file($file)) {
                return $file;
            }
        }

        return false;
    }

    public function frontControllerPath(string $sitePath, string $siteName, string $uri): ?string
    {
        if (preg_match('#^/admin_panel(/|$)#i', $uri)) {
            // React dev server (localhost:8003) mathi API call mate
            header('Access-Control-Allow-Origin: *');
            header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
            header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
            if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
                http_response_code(204);
                exit;
            }

            $_SERVER['SCRIPT_FILENAME'] = $sitePath . '/admin_panel/index.php';
            $_SERVER['SCRIPT_NAME'] = '/admin_panel/index.php';
            $_SERVER['PHP_SELF'] = '/admin_panel/index.php';
            $_SERVER['DOCUMENT_ROOT'] = $sitePath;
            chdir($sitePath . '/admin_panel');

            return $sitePath . '/admin_panel/index.php';
        }

        return $sitePath . '/spa.php';
    }
}

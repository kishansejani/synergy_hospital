<?php
defined('BASEPATH') OR exit('No direct script access allowed');

/*
| -------------------------------------------------------------------------
| Hooks
| -------------------------------------------------------------------------
| This file lets you define "hooks" to extend CI without hacking the core
| files.  Please see the user guide for info:
|
|	http://codeigniter.com/user_guide/general/hooks.html
|
*/

// ---- User wise rights + automatic DB updates (2026-10 Synergy updates) ----
$hook['post_controller_constructor'][] = array(
    'class'    => 'Access_control',
    'function' => 'check',
    'filename' => 'Access_control.php',
    'filepath' => 'hooks',
);

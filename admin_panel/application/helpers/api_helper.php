<?php
defined('BASEPATH') OR exit('No direct script access allowed');

/**
 * Helpers for the public JSON endpoints used by the React website
 * (Save_Appointment, Save_health_checkup ...).
 */

if (!function_exists('api_cors')) {
    /**
     * Send proper CORS headers.
     * Old code sent "Access-Control-Allow-Origin: https://synergyhospital.co.in/" (note the trailing
     * slash). Browsers compare the origin literally ("https://synergyhospital.co.in"), so that header
     * never matched and every booking request opened from www.synergyhospital.co.in or localhost
     * failed with a CORS "Server error".
     */
    function api_cors($methods = 'POST, OPTIONS')
    {
        $allowed = array(
            'https://synergyhospital.co.in',
            'https://www.synergyhospital.co.in',
            'http://synergyhospital.co.in',
            'http://www.synergyhospital.co.in',
            'http://localhost:8003',
            'http://127.0.0.1:8003',
            'http://localhost:5173',
            'http://synergy_new.test',
        );
        $origin = isset($_SERVER['HTTP_ORIGIN']) ? rtrim($_SERVER['HTTP_ORIGIN'], '/') : '';
        $allow  = in_array($origin, $allowed, true) ? $origin : 'https://synergyhospital.co.in';

        header('Access-Control-Allow-Origin: ' . $allow);
        header('Vary: Origin');
        header('Access-Control-Allow-Methods: ' . $methods);
        header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
        header('Access-Control-Max-Age: 86400');
    }
}

if (!function_exists('api_json_and_continue')) {
    /**
     * Send the JSON answer to the browser immediately and keep the script running afterwards
     * (used to send e-mails after the visitor already got "success", so a slow / blocked SMTP
     * server can never turn a saved booking into an error on the website).
     */
    function api_json_and_continue($payload, $http_code = 200)
    {
        ignore_user_abort(true);
        @set_time_limit(120);

        $json = json_encode($payload);
        if (!headers_sent()) {
            http_response_code($http_code);
            header('Content-Type: application/json; charset=utf-8');
            header('Content-Length: ' . strlen($json));
            header('Connection: close');
        }
        echo $json;

        if (function_exists('fastcgi_finish_request')) {
            fastcgi_finish_request();
        } elseif (function_exists('litespeed_finish_request')) {
            litespeed_finish_request();
        } else {
            while (ob_get_level() > 0) {
                @ob_end_flush();
            }
            @flush();
        }
    }
}

if (!function_exists('api_parse_date')) {
    /** Accept dd-mm-yyyy, dd/mm/yyyy or yyyy-mm-dd and return yyyy-mm-dd (or null). */
    function api_parse_date($value)
    {
        $value = trim((string) $value);
        if ($value === '') {
            return null;
        }
        foreach (array('d-m-Y', 'd/m/Y', 'Y-m-d') as $format) {
            $d = DateTime::createFromFormat($format, $value);
            if ($d && $d->format($format) === $value) {
                return $d->format('Y-m-d');
            }
        }
        return null;
    }
}

if (!function_exists('api_parse_time')) {
    /** Accept HH:MM / HH:MM:SS and return HH:MM:SS (or null). */
    function api_parse_time($value)
    {
        $value = trim((string) $value);
        if (preg_match('/^([01]?\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/', $value, $m)) {
            return sprintf('%02d:%02d:%02d', $m[1], $m[2], isset($m[3]) ? $m[3] : 0);
        }
        return null;
    }
}

<?php
/**
 * LPC block theme bootstrap.
 *
 * @package lpc
 */

declare(strict_types=1);

$lpc_includes = [
    __DIR__ . '/inc/setup.php',
    __DIR__ . '/inc/theme-support.php',
    __DIR__ . '/inc/editor-governance.php',
];

foreach ($lpc_includes as $lpc_file) {
    if (file_exists($lpc_file)) {
        require_once $lpc_file;
    }
}

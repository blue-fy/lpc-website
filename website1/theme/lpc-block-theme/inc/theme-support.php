<?php
/**
 * Frontend and editor assets.
 *
 * @package lpc
 */

declare(strict_types=1);

function lpc_enqueue_assets(): void
{
    $css_path = get_theme_file_path('assets/css/front.css');
    $js_path  = get_theme_file_path('assets/js/front.js');
    $css_ver  = file_exists($css_path) ? (string) filemtime($css_path) : wp_get_theme()->get('Version');
    $js_ver   = file_exists($js_path) ? (string) filemtime($js_path) : wp_get_theme()->get('Version');

    wp_enqueue_style(
        'lpc-front',
        get_theme_file_uri('assets/css/front.css'),
        [],
        $css_ver
    );

    wp_enqueue_script(
        'lpc-front',
        get_theme_file_uri('assets/js/front.js'),
        [],
        $js_ver,
        true
    );
}
add_action('wp_enqueue_scripts', 'lpc_enqueue_assets');

function lpc_enqueue_editor_assets(): void
{
    $editor_path = get_theme_file_path('assets/css/editor.css');
    $editor_ver  = file_exists($editor_path) ? (string) filemtime($editor_path) : wp_get_theme()->get('Version');

    wp_enqueue_style(
        'lpc-editor',
        get_theme_file_uri('assets/css/editor.css'),
        ['wp-edit-blocks'],
        $editor_ver
    );
}
add_action('enqueue_block_editor_assets', 'lpc_enqueue_editor_assets');

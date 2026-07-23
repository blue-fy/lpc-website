<?php
/**
 * Theme setup hooks.
 *
 * @package lpc
 */

declare(strict_types=1);

function lpc_setup(): void
{
    add_theme_support('wp-block-styles');
    add_theme_support('editor-styles');
    add_theme_support('responsive-embeds');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-spacing');
    add_editor_style('assets/css/editor.css');
    register_nav_menus([
        'primary' => __('Primary Navigation', 'lpc'),
        'footer'  => __('Footer Navigation', 'lpc'),
        'utility' => __('Utility Navigation', 'lpc'),
    ]);
}
add_action('after_setup_theme', 'lpc_setup');

function lpc_register_pattern_categories(): void
{
    if (function_exists('register_block_pattern_category')) {
        register_block_pattern_category(
            'lpc-pages',
            ['label' => __('LPC Page Starters', 'lpc')]
        );

        register_block_pattern_category(
            'lpc-sections',
            ['label' => __('LPC Sections', 'lpc')]
        );
    }
}
add_action('init', 'lpc_register_pattern_categories');

function lpc_register_block_category(array $categories): array
{
    $categories[] = [
        'slug'  => 'lpc',
        'title' => __('LPC Blocks', 'lpc'),
        'icon'  => 'admin-home',
    ];

    return $categories;
}
add_filter('block_categories_all', 'lpc_register_block_category');

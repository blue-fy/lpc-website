<?php
/**
 * Editor constraints and starter helpers.
 *
 * @package lpc
 */

declare(strict_types=1);

function lpc_get_allowed_blocks(): array
{
    $core_blocks = [
        'core/paragraph',
        'core/heading',
        'core/list',
        'core/buttons',
        'core/button',
        'core/image',
        'core/separator',
        'core/spacer',
        'core/shortcode',
        'core/group',
        'core/columns',
        'core/column',
        'core/post-featured-image',
        'core/post-title',
        'core/post-excerpt',
        'core/query',
        'core/query-pagination',
        'core/query-pagination-next',
        'core/query-pagination-previous',
        'core/query-title',
        'core/navigation',
        'core/site-logo',
        'core/site-title',
        'core/template-part',
        'core/cover',
        'core/pullquote',
        'core/media-text',
        'core/gallery',
        'core/html',
    ];

    return array_values(array_unique($core_blocks));
}

function lpc_filter_allowed_blocks($allowed_blocks, WP_Block_Editor_Context $context): array
{
    if (! empty($context->post) && 'page' === $context->post->post_type) {
        return lpc_get_allowed_blocks();
    }

    return is_array($allowed_blocks) ? $allowed_blocks : lpc_get_allowed_blocks();
}
add_filter('allowed_block_types_all', 'lpc_filter_allowed_blocks', 10, 2);

function lpc_get_page_starter_pattern(string $template_slug): string
{
    $map = [
        'page-about'      => 'lpc/about-starter',
        'page-ministries' => 'lpc/ministries-starter',
        'page-youth'      => 'lpc/youth-starter',
        'page-branches'   => 'lpc/branches-starter',
        'page-branch'     => 'lpc/branch-page-starter',
        'page-pastors'    => 'lpc/pastors-starter',
        'page-watch'      => 'lpc/watch-starter',
        'page-contact'    => 'lpc/contact-planvisit-starters',
        'page-plan-visit' => 'lpc/contact-planvisit-starters',
        'front-page'      => 'lpc/home-starter',
    ];

    return $map[$template_slug] ?? '';
}

function lpc_editor_context_notice(): void
{
    $screen = function_exists('get_current_screen') ? get_current_screen() : null;

    if (! $screen || 'page' !== $screen->post_type) {
        return;
    }

    echo '<div class="notice notice-info"><p>';
    echo esc_html__('Use the LPC starter patterns and structured LPC blocks only. Layout and styling are theme-controlled.', 'lpc');
    echo '</p></div>';
}
add_action('admin_notices', 'lpc_editor_context_notice');

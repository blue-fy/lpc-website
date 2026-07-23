<?php
/**
 * Front Page Template
 *
 * @package Elevate_Church
 */

get_header();
?>

<!-- Hero Section -->
<?php get_template_part( 'template-parts/section', 'hero' ); ?>

<!-- Live Stream Section -->
<?php get_template_part( 'template-parts/section', 'livestream' ); ?>

<!-- Events Section -->
<?php get_template_part( 'template-parts/section', 'events' ); ?>

<!-- Sermons Section -->
<?php get_template_part( 'template-parts/section', 'sermons' ); ?>

<!-- Community Groups Section -->
<?php get_template_part( 'template-parts/section', 'community' ); ?>

<!-- Giving Section -->
<?php get_template_part( 'template-parts/section', 'giving' ); ?>

<!-- Branch Locations Section -->
<?php get_template_part( 'template-parts/section', 'branches' ); ?>

<?php
get_footer();

<?php
/**
 * Hero Section Template Part
 *
 * @package Elevate_Church
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$hero_title      = get_theme_mod( 'hero_title', 'London Pentecostal Church' );
$hero_subtitle   = get_theme_mod( 'hero_subtitle', 'A vibrant, multicultural church family building a spiritual house for spiritual sacrifices across London and Essex.' );
$hero_background = get_theme_mod( 'hero_background' );
?>

<section class="hero" id="hero">
    <div class="hero-background">
        <?php if ( $hero_background ) : ?>
            <img src="<?php echo esc_url( $hero_background ); ?>" alt="">
        <?php else : ?>
            <img src="<?php echo esc_url( ELEVATE_URI . '/assets/images/hero-bg.jpg' ); ?>" alt="">
        <?php endif; ?>
        <div class="hero-overlay"></div>
    </div>

    <div class="container">
        <div class="hero-content" data-animate>
            <!-- Live Badge -->
            <div class="hero-badge">
                <span class="pulse"></span>
                <span><?php esc_html_e( 'Join us this Sunday at 10:30 AM', 'elevate-church' ); ?></span>
            </div>

            <!-- Title -->
            <h1 class="text-balance">
                <?php
                $title_parts = explode( ' ', $hero_title );
                $last_word   = array_pop( $title_parts );
                echo esc_html( implode( ' ', $title_parts ) );
                ?>
                <span><?php echo esc_html( $last_word ); ?></span>
            </h1>

            <!-- Description -->
            <p class="hero-description">
                <?php echo esc_html( $hero_subtitle ); ?>
            </p>

            <!-- Action Buttons -->
            <div class="hero-actions">
                <a href="<?php echo esc_url( home_url( '/plan-your-visit/' ) ); ?>" class="btn btn-accent btn-lg">
                    <?php esc_html_e( 'Plan Your Visit', 'elevate-church' ); ?>
                    <?php echo elevate_icon( 'arrow-right' ); ?>
                </a>
                <a href="<?php echo esc_url( home_url( '/watch-sermons/' ) ); ?>" class="btn btn-outline btn-lg">
                    <?php echo elevate_icon( 'play' ); ?>
                    <?php esc_html_e( 'Watch Sermons', 'elevate-church' ); ?>
                </a>
            </div>

            <!-- Stats -->
            <div class="hero-stats">
                <div class="hero-stat">
                    <div class="hero-stat-value">5</div>
                    <div class="hero-stat-label"><?php esc_html_e( 'Branch Locations', 'elevate-church' ); ?></div>
                </div>
                <div class="hero-stat">
                    <div class="hero-stat-value">10:30</div>
                    <div class="hero-stat-label"><?php esc_html_e( 'Sunday Worship', 'elevate-church' ); ?></div>
                </div>
                <div class="hero-stat">
                    <div class="hero-stat-value">7:30</div>
                    <div class="hero-stat-label"><?php esc_html_e( 'Wednesday Prayer', 'elevate-church' ); ?></div>
                </div>
            </div>
        </div>
    </div>
</section>

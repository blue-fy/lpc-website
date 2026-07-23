<?php
/**
 * Header Template
 *
 * @package Elevate_Church
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header id="site-header" class="site-header">
    <div class="container">
        <div class="header-inner">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="site-logo site-logo--lpc" aria-label="London Pentecostal Church home">
                <img src="<?php echo esc_url( ELEVATE_URI . '/assets/images/lpc-logo.png' ); ?>" alt="London Pentecostal Church logo" class="site-logo-image">
                <span class="site-logo-lines">
                    <span class="site-logo-line">London</span>
                    <span class="site-logo-line site-logo-line--accent">Pentecostal</span>
                    <span class="site-logo-line">Church</span>
                </span>
            </a>

            <nav class="main-nav" aria-label="<?php esc_attr_e( 'Primary Navigation', 'elevate-church' ); ?>">
                <div class="main-nav-inner">
                    <?php
                    if ( has_nav_menu( 'primary' ) ) {
                        wp_nav_menu( array(
                            'theme_location' => 'primary',
                            'container'      => false,
                            'menu_class'     => 'nav-menu',
                            'fallback_cb'    => false,
                            'walker'         => new Elevate_Nav_Walker(),
                        ) );
                    } else {
                        ?>
                        <ul class="nav-menu nav-menu-fallback">
                            <li><a href="<?php echo esc_url( home_url( '/#watch' ) ); ?>">Watch Live</a></li>
                            <li><a href="<?php echo esc_url( home_url( '/#events' ) ); ?>">Events</a></li>
                            <li><a href="<?php echo esc_url( home_url( '/watch-sermons/' ) ); ?>">Sermons</a></li>
                            <li><a href="<?php echo esc_url( home_url( '/#community' ) ); ?>">Community</a></li>
                            <li><a href="<?php echo esc_url( home_url( '/branches/' ) ); ?>">Branches</a></li>
                            <li><a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>">Contact</a></li>
                        </ul>
                        <?php
                    }
                    ?>
                    <a href="<?php echo esc_url( home_url( '/plan-your-visit/' ) ); ?>" class="btn btn-accent header-cta">
                        Plan Your Visit
                    </a>
                </div>
            </nav>

            <button class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="<?php esc_attr_e( 'Toggle Menu', 'elevate-church' ); ?>" aria-expanded="false" aria-controls="mobile-menu">
                <span></span>
                <span></span>
                <span></span>
            </button>
        </div>
    </div>
</header>

<!-- Mobile Menu Overlay -->
<div class="mobile-menu-overlay" id="mobile-menu-overlay"></div>

<!-- Mobile Menu -->
<nav class="mobile-menu" id="mobile-menu" aria-label="<?php esc_attr_e( 'Mobile Navigation', 'elevate-church' ); ?>">
    <div class="mobile-menu-header">
        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="site-logo site-logo--lpc">
            <img src="<?php echo esc_url( ELEVATE_URI . '/assets/images/lpc-logo.png' ); ?>" alt="London Pentecostal Church logo" class="site-logo-image">
            <span class="site-logo-lines">
                <span class="site-logo-line">London</span>
                <span class="site-logo-line site-logo-line--accent">Pentecostal</span>
                <span class="site-logo-line">Church</span>
            </span>
        </a>
        <button class="mobile-menu-close" id="mobile-menu-close" aria-label="<?php esc_attr_e( 'Close Menu', 'elevate-church' ); ?>">
            <?php echo elevate_icon( 'x' ); ?>
        </button>
    </div>
    <div class="mobile-menu-content">
        <?php
        if ( has_nav_menu( 'mobile' ) ) {
            wp_nav_menu( array(
                'theme_location' => 'mobile',
                'container'      => false,
                'menu_class'     => 'mobile-nav-menu',
                'fallback_cb'    => false,
            ) );
        } elseif ( has_nav_menu( 'primary' ) ) {
            wp_nav_menu( array(
                'theme_location' => 'primary',
                'container'      => false,
                'menu_class'     => 'mobile-nav-menu',
                'fallback_cb'    => false,
            ) );
        } else {
            ?>
            <ul class="mobile-nav-menu">
                <li><a href="<?php echo esc_url( home_url( '/#watch' ) ); ?>">Watch Live</a></li>
                <li><a href="<?php echo esc_url( home_url( '/#events' ) ); ?>">Events</a></li>
                <li><a href="<?php echo esc_url( home_url( '/watch-sermons/' ) ); ?>">Sermons</a></li>
                <li><a href="<?php echo esc_url( home_url( '/#community' ) ); ?>">Community</a></li>
                <li><a href="<?php echo esc_url( home_url( '/branches/' ) ); ?>">Branches</a></li>
                <li><a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>">Contact</a></li>
            </ul>
            <?php
        }
        ?>
        <div class="mobile-menu-cta">
            <a href="<?php echo esc_url( home_url( '/plan-your-visit/' ) ); ?>" class="btn btn-accent btn-lg">Plan Your Visit</a>
        </div>
    </div>
</nav>

<main id="main-content" class="site-main">

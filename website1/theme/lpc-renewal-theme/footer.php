<?php
/**
 * Footer Template
 *
 * @package Elevate_Church
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}
?>
</main><!-- #main-content -->

<footer class="site-footer">
    <div class="container">
        <div class="footer-grid">
            <div class="footer-brand">
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="site-logo site-logo--lpc">
                    <img src="<?php echo esc_url( ELEVATE_URI . '/assets/images/lpc-logo.png' ); ?>" alt="London Pentecostal Church logo" class="site-logo-image">
                    <span class="site-logo-lines">
                        <span class="site-logo-line">London</span>
                        <span class="site-logo-line site-logo-line--accent">Pentecostal</span>
                        <span class="site-logo-line">Church</span>
                    </span>
                </a>
                <p>
                    <?php echo esc_html( get_bloginfo( 'description' ) ?: 'A family of faith, loving God and serving our community across London and Essex.' ); ?>
                </p>
                <?php elevate_social_links(); ?>
            </div>

            <div class="footer-column">
                <h4 class="footer-heading"><?php esc_html_e( 'Quick Links', 'elevate-church' ); ?></h4>
                <?php
                if ( has_nav_menu( 'footer' ) ) {
                    wp_nav_menu( array(
                        'theme_location' => 'footer',
                        'container'      => false,
                        'menu_class'     => 'footer-links',
                        'fallback_cb'    => false,
                        'depth'          => 1,
                    ) );
                } else {
                    ?>
                    <ul class="footer-links">
                        <li><a href="<?php echo esc_url( home_url( '/about' ) ); ?>"><?php esc_html_e( 'About Us', 'elevate-church' ); ?></a></li>
                        <li><a href="<?php echo esc_url( home_url( '/watch-sermons/' ) ); ?>"><?php esc_html_e( 'Sermons', 'elevate-church' ); ?></a></li>
                        <li><a href="<?php echo esc_url( home_url( '/#events' ) ); ?>"><?php esc_html_e( 'Events', 'elevate-church' ); ?></a></li>
                        <li><a href="<?php echo esc_url( home_url( '/branches/' ) ); ?>"><?php esc_html_e( 'Branches', 'elevate-church' ); ?></a></li>
                        <li><a href="<?php echo esc_url( home_url( '/plan-your-visit/' ) ); ?>"><?php esc_html_e( 'Plan Your Visit', 'elevate-church' ); ?></a></li>
                    </ul>
                    <?php
                }
                ?>
            </div>

            <div class="footer-column">
                <h4 class="footer-heading"><?php esc_html_e( 'Contact Us', 'elevate-church' ); ?></h4>
                <ul class="footer-links">
                    <?php
                    $address = get_theme_mod( 'church_address', 'Unit 3, 45 Smith Dorrien Road, London, SW18 1AQ' );
                    $phone   = get_theme_mod( 'church_phone', '020 8874 0454' );
                    $email   = get_theme_mod( 'church_email', 'info@londonpentecostal.org.uk' );
                    ?>
                    <?php if ( $address ) : ?>
                        <li class="contact-item">
                            <?php echo elevate_icon( 'map-pin' ); ?>
                            <span><?php echo esc_html( $address ); ?></span>
                        </li>
                    <?php endif; ?>
                    <?php if ( $phone ) : ?>
                        <li class="contact-item">
                            <?php echo elevate_icon( 'phone' ); ?>
                            <a href="tel:<?php echo esc_attr( preg_replace( '/[^0-9+]/', '', $phone ) ); ?>">
                                <?php echo esc_html( $phone ); ?>
                            </a>
                        </li>
                    <?php endif; ?>
                    <?php if ( $email ) : ?>
                        <li class="contact-item">
                            <?php echo elevate_icon( 'mail' ); ?>
                            <a href="mailto:<?php echo esc_attr( $email ); ?>">
                                <?php echo esc_html( $email ); ?>
                            </a>
                        </li>
                    <?php endif; ?>
                </ul>
            </div>

            <div class="footer-column">
                <h4 class="footer-heading"><?php esc_html_e( 'Service Times', 'elevate-church' ); ?></h4>
                <ul class="footer-links">
                    <li>Sunday Service - 10:30 AM</li>
                    <li>Wednesday Prayer - 7:30 PM</li>
                    <li>Sunday School - 10:30 AM</li>
                    <li>Youth Service (Fri) - 7:00 PM</li>
                </ul>
            </div>
        </div>

        <div class="footer-bottom">
            <p>
                &copy; <?php echo esc_html( date( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?>. 
                <?php esc_html_e( 'All rights reserved.', 'elevate-church' ); ?>
            </p>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>
</body>
</html>

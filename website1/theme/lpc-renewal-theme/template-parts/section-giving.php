<?php
/**
 * Giving Section Template Part
 *
 * @package Elevate_Church
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}
?>

<section class="giving-section section" id="giving">
    <div class="giving-background">
        <img src="<?php echo esc_url( ELEVATE_URI . '/assets/images/giving.jpg' ); ?>" alt="">
    </div>

    <div class="container">
        <div class="giving-content" data-animate>
            <span class="section-badge" style="background-color: var(--color-accent); color: var(--color-dark);">
                <?php esc_html_e( 'Generosity', 'elevate-church' ); ?>
            </span>
            <h2 class="section-title" style="color: #fff;">
                <?php esc_html_e( 'Support the Mission', 'elevate-church' ); ?>
            </h2>
            <p class="section-description" style="color: rgba(255,255,255,0.9); max-width: 600px; margin: 0 auto;">
                <?php esc_html_e( 'Your generosity helps LPC serve families, disciple young people, strengthen branches, and reach our communities with the Gospel.', 'elevate-church' ); ?>
            </p>

            <div class="giving-methods">
                <div class="giving-method">
                    <div class="giving-method-icon">
                        <?php echo elevate_icon( 'credit-card' ); ?>
                    </div>
                    <span><?php esc_html_e( 'Card', 'elevate-church' ); ?></span>
                </div>
                <div class="giving-method">
                    <div class="giving-method-icon">
                        <?php echo elevate_icon( 'smartphone' ); ?>
                    </div>
                    <span><?php esc_html_e( 'Mobile', 'elevate-church' ); ?></span>
                </div>
                <div class="giving-method">
                    <div class="giving-method-icon">
                        <?php echo elevate_icon( 'building' ); ?>
                    </div>
                    <span><?php esc_html_e( 'Bank', 'elevate-church' ); ?></span>
                </div>
            </div>

            <div class="flex justify-center gap-md" style="margin-top: 2rem;">
                <a href="<?php echo esc_url( home_url( '/#giving' ) ); ?>" class="btn btn-accent btn-lg">
                    <?php echo elevate_icon( 'heart' ); ?>
                    <?php esc_html_e( 'Give Now', 'elevate-church' ); ?>
                </a>
                <a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>" class="btn btn-outline btn-lg" style="color: #fff; border-color: #fff;">
                    <?php esc_html_e( 'Contact the Church Office', 'elevate-church' ); ?>
                </a>
            </div>
        </div>
    </div>
</section>

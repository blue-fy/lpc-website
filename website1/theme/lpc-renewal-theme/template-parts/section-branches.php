<?php
/**
 * Branch Locations Section Template Part
 *
 * @package Elevate_Church
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$branches = array(
    array(
        'name'    => 'Chadwell Heath',
        'subtitle'=> 'Mother Church',
        'logo'    => ELEVATE_URI . '/assets/images/lpc-logo.png',
        'href'    => home_url( '/chadwell-heath/' ),
    ),
    array(
        'name'    => 'Chelmsford',
        'subtitle'=> 'Pentecostal Church',
        'logo'    => ELEVATE_URI . '/assets/images/chelmsford-logo.png',
        'href'    => home_url( '/chelmsford/' ),
    ),
    array(
        'name'    => 'Harlow',
        'subtitle'=> 'Pentecostal Church',
        'logo'    => ELEVATE_URI . '/assets/images/harlow-logo.png',
        'href'    => home_url( '/harlow/' ),
    ),
    array(
        'name'    => 'Basildon',
        'subtitle'=> 'Pentecostal Church',
        'logo'    => ELEVATE_URI . '/assets/images/basildon-logo.png',
        'href'    => home_url( '/basildon/' ),
    ),
    array(
        'name'    => 'South London',
        'subtitle'=> 'Pentecostal Church',
        'logo'    => ELEVATE_URI . '/assets/images/south-london-logo.png',
        'href'    => home_url( '/south-london/' ),
    ),
);
?>

<section class="branches-section section" id="branches">
    <div class="container">
        <div class="section-header" data-animate>
            <span class="section-badge" style="background-color: var(--color-secondary);">
                <?php esc_html_e( 'Our Branches', 'elevate-church' ); ?>
            </span>
            <h2 class="section-title" style="color: #fff;">
                <?php esc_html_e( 'A Church Family Across London & Essex', 'elevate-church' ); ?>
            </h2>
            <p class="section-description" style="color: rgba(255,255,255,0.7);">
                <?php esc_html_e( 'Worship with the LPC family at a branch near you and stay connected across the wider church community.', 'elevate-church' ); ?>
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
            <?php foreach ( $branches as $branch ) : ?>
                <article class="branch-card" data-animate>
                    <div class="branch-card__brand">
                        <img src="<?php echo esc_url( $branch['logo'] ); ?>" alt="<?php echo esc_attr( $branch['name'] ); ?> logo" class="branch-logo">
                        <div class="branch-meta">
                            <h3 class="branch-name"><?php echo esc_html( $branch['name'] ); ?></h3>
                            <p class="branch-subtitle"><?php echo esc_html( $branch['subtitle'] ); ?></p>
                        </div>
                    </div>
                    <a href="<?php echo esc_url( $branch['href'] ); ?>" class="btn btn-outline btn-sm" style="margin-top: 1rem; color: #fff; border-color: rgba(255,255,255,0.3);">
                        <?php esc_html_e( 'Visit Branch', 'elevate-church' ); ?>
                    </a>
                </article>
            <?php endforeach; ?>
        </div>
    </div>
</section>

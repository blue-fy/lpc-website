<?php
/**
 * Community Groups Section Template Part
 *
 * @package Elevate_Church
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

// Get community groups
$groups = elevate_get_groups( 4 );

// Sample groups if none exist
$sample_groups = array(
    array(
        'title'       => 'Sunday School',
        'description' => 'Building strong foundations in the Word for every generation.',
    ),
    array(
        'title'       => 'Youth Fellowship',
        'description' => 'A vibrant space for young people to worship, learn, and grow together.',
    ),
    array(
        'title'       => 'Prayer Gatherings',
        'description' => 'Midweek moments of intercession, encouragement, and spiritual renewal.',
    ),
    array(
        'title'       => 'Serve Teams',
        'description' => 'Use your gifts in worship, media, hospitality, and community outreach.',
    ),
);
?>

<section class="community-section section" id="community">
    <div class="container">
        <div class="section-header" data-animate>
            <span class="section-badge"><?php esc_html_e( 'Get Connected', 'elevate-church' ); ?></span>
            <h2 class="section-title"><?php esc_html_e( 'Find Your Community', 'elevate-church' ); ?></h2>
            <p class="section-description">
                <?php esc_html_e( 'Life at LPC is built around worship, prayer, discipleship, and fellowship across every branch.', 'elevate-church' ); ?>
            </p>
        </div>

        <div class="card" style="background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%); padding: 3rem; text-align: center; margin-bottom: 3rem;" data-animate>
            <h3 style="color: #fff; font-size: 1.5rem; max-width: 700px; margin: 0 auto;">
                &ldquo;<?php esc_html_e( 'A church family across London and Essex, united in faith and service.', 'elevate-church' ); ?>&rdquo;
            </h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
            <?php if ( $groups->have_posts() ) : ?>
                <?php while ( $groups->have_posts() ) : $groups->the_post(); ?>
                    <article class="community-card" data-animate>
                        <?php if ( has_post_thumbnail() ) : ?>
                            <?php the_post_thumbnail( 'elevate-square', array( 'alt' => get_the_title() ) ); ?>
                        <?php else : ?>
                            <img src="<?php echo esc_url( ELEVATE_URI . '/assets/images/community.jpg' ); ?>" alt="<?php echo esc_attr( $group['title'] ); ?>">
                        <?php endif; ?>
                        <div class="community-card-overlay">
                            <h4 class="community-card-title"><?php the_title(); ?></h4>
                            <p class="community-card-description"><?php echo esc_html( get_the_excerpt() ); ?></p>
                        </div>
                    </article>
                <?php endwhile; ?>
                <?php wp_reset_postdata(); ?>
            <?php else : ?>
                <!-- Sample Groups (shown when no groups exist) -->
                <?php foreach ( $sample_groups as $group ) : ?>
                    <article class="community-card" data-animate>
                        <div style="width: 100%; height: 100%; background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);"></div>
                        <div class="community-card-overlay">
                            <h4 class="community-card-title"><?php echo esc_html( $group['title'] ); ?></h4>
                            <p class="community-card-description"><?php echo esc_html( $group['description'] ); ?></p>
                        </div>
                    </article>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>

        <div class="flex justify-center" style="margin-top: 3rem;" data-animate>
            <a href="<?php echo esc_url( home_url( '/ministries/' ) ); ?>" class="btn btn-primary">
                <?php echo elevate_icon( 'users' ); ?>
                <?php esc_html_e( 'Explore Ministries', 'elevate-church' ); ?>
            </a>
        </div>
    </div>
</section>

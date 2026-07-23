<?php
/**
 * Events Section Template Part
 *
 * @package Elevate_Church
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

// Get upcoming events
$events = elevate_get_upcoming_events( 3 );

// Sample events if none exist
$sample_events = array(
    array(
        'title'    => 'Prayer & Fasting Week',
        'date'     => date( 'Y-m-d', strtotime( '+3 days' ) ),
        'time'     => '7:00 PM Nightly',
        'location' => 'Across all branches',
        'category' => 'Prayer',
        'image'    => ELEVATE_URI . '/assets/images/event-1.jpg',
    ),
    array(
        'title'    => 'Youth Fellowship Friday',
        'date'     => date( 'Y-m-d', strtotime( '+7 days' ) ),
        'time'     => '7:00 PM',
        'location' => 'Harlow & online',
        'category' => 'Youth',
        'image'    => ELEVATE_URI . '/assets/images/event-2.jpg',
    ),
    array(
        'title'    => 'Worship & Word Night',
        'date'     => date( 'Y-m-d', strtotime( '+14 days' ) ),
        'time'     => '6:30 PM',
        'location' => 'Chadwell Heath',
        'category' => 'Worship',
        'image'    => ELEVATE_URI . '/assets/images/event-1.jpg',
    ),
);
?>

<section class="events-section section" id="events">
    <div class="container">
        <div class="section-header" data-animate>
            <span class="section-badge"><?php esc_html_e( 'Upcoming Events', 'elevate-church' ); ?></span>
            <h2 class="section-title"><?php esc_html_e( 'Upcoming Events', 'elevate-church' ); ?></h2>
            <p class="section-description">
                <?php esc_html_e( 'Gather with the LPC family through prayer, worship, youth fellowship, and events across London and Essex.', 'elevate-church' ); ?>
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <?php if ( $events->have_posts() ) : ?>
                <?php while ( $events->have_posts() ) : $events->the_post(); ?>
                    <?php
                    $event_date     = get_post_meta( get_the_ID(), 'event_date', true );
                    $event_time     = get_post_meta( get_the_ID(), 'event_time', true );
                    $event_location = get_post_meta( get_the_ID(), 'event_location', true );
                    $date_parts     = elevate_format_event_date( $event_date );
                    $categories     = get_the_terms( get_the_ID(), 'event_category' );
                    ?>
                    <article class="card event-card" data-animate>
                        <?php if ( $date_parts ) : ?>
                            <div class="event-date">
                                <span class="event-date-day"><?php echo esc_html( $date_parts['day'] ); ?></span>
                                <span class="event-date-month"><?php echo esc_html( $date_parts['month'] ); ?></span>
                            </div>
                        <?php endif; ?>

                        <?php if ( has_post_thumbnail() ) : ?>
                            <?php the_post_thumbnail( 'elevate-card', array( 'class' => 'card-image' ) ); ?>
                        <?php endif; ?>

                        <div class="card-body">
                            <?php if ( $categories && ! is_wp_error( $categories ) ) : ?>
                                <span class="event-category"><?php echo esc_html( $categories[0]->name ); ?></span>
                            <?php endif; ?>

                            <h3 class="event-title"><?php the_title(); ?></h3>

                            <div class="event-meta">
                                <?php if ( $event_time ) : ?>
                                    <span class="event-meta-item">
                                        <?php echo elevate_icon( 'clock' ); ?>
                                        <?php echo esc_html( $event_time ); ?>
                                    </span>
                                <?php endif; ?>
                                <?php if ( $event_location ) : ?>
                                    <span class="event-meta-item">
                                        <?php echo elevate_icon( 'map-pin' ); ?>
                                        <?php echo esc_html( $event_location ); ?>
                                    </span>
                                <?php endif; ?>
                            </div>

                            <a href="<?php the_permalink(); ?>" class="btn btn-primary" style="margin-top: 1rem;">
                                <?php esc_html_e( 'Learn More', 'elevate-church' ); ?>
                            </a>
                        </div>
                    </article>
                <?php endwhile; ?>
                <?php wp_reset_postdata(); ?>
            <?php else : ?>
                <!-- Sample Events (shown when no events exist) -->
                <?php foreach ( $sample_events as $event ) : ?>
                    <?php $date_parts = elevate_format_event_date( $event['date'] ); ?>
                    <article class="card event-card" data-animate>
                        <div class="event-date">
                            <span class="event-date-day"><?php echo esc_html( $date_parts['day'] ); ?></span>
                            <span class="event-date-month"><?php echo esc_html( $date_parts['month'] ); ?></span>
                        </div>

                        <img src="<?php echo esc_url( $event['image'] ); ?>" alt="<?php echo esc_attr( $event['title'] ); ?>" class="card-image">

                        <div class="card-body">
                            <span class="event-category"><?php echo esc_html( $event['category'] ); ?></span>
                            <h3 class="event-title"><?php echo esc_html( $event['title'] ); ?></h3>

                            <div class="event-meta">
                                <span class="event-meta-item">
                                    <?php echo elevate_icon( 'clock' ); ?>
                                    <?php echo esc_html( $event['time'] ); ?>
                                </span>
                                <span class="event-meta-item">
                                    <?php echo elevate_icon( 'map-pin' ); ?>
                                    <?php echo esc_html( $event['location'] ); ?>
                                </span>
                            </div>

                            <a href="#" class="btn btn-primary" style="margin-top: 1rem;">
                                <?php esc_html_e( 'Learn More', 'elevate-church' ); ?>
                            </a>
                        </div>
                    </article>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>

        <div class="flex justify-center" style="margin-top: 3rem;" data-animate>
            <a href="<?php echo esc_url( home_url( '/articles/' ) ); ?>" class="btn btn-outline">
                <?php esc_html_e( 'View All Events', 'elevate-church' ); ?>
                <?php echo elevate_icon( 'arrow-right' ); ?>
            </a>
        </div>
    </div>
</section>

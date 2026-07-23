<?php
/**
 * Sermons Section Template Part
 *
 * @package Elevate_Church
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

// Get latest sermons
$sermons = elevate_get_latest_sermons( 3 );

// Sample sermons if none exist
$sample_sermons = array(
    array(
        'title'   => 'Walking by Faith',
        'series'  => 'Faith for Every Season',
        'speaker' => 'Pastor Emmanuel O.',
    ),
    array(
        'title'   => 'The Power of Prayer',
        'series'  => 'Draw Near to God',
        'speaker' => 'Pastor Emmanuel O.',
    ),
    array(
        'title'   => 'Anchored in Hope',
        'series'  => 'Grace for Today',
        'speaker' => 'Pastor Emmanuel O.',
    ),
);
?>

<section class="sermons-section section" id="sermons">
    <div class="container">
        <div class="section-header" data-animate>
            <span class="section-badge"><?php esc_html_e( 'Recent Messages', 'elevate-church' ); ?></span>
            <h2 class="section-title"><?php esc_html_e( 'Recent Sermons', 'elevate-church' ); ?></h2>
            <p class="section-description">
                <?php esc_html_e( 'Catch up on recent messages and listen again to the Word that strengthens faith and shapes daily life.', 'elevate-church' ); ?>
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <?php if ( $sermons->have_posts() ) : ?>
                <?php while ( $sermons->have_posts() ) : $sermons->the_post(); ?>
                    <?php
                    $series   = get_the_terms( get_the_ID(), 'sermon_series' );
                    $speakers = get_the_terms( get_the_ID(), 'sermon_speaker' );
                    ?>
                    <article class="card sermon-card card-dark" data-animate>
                        <div style="position: relative;">
                            <?php if ( has_post_thumbnail() ) : ?>
                                <?php the_post_thumbnail( 'elevate-card', array( 'class' => 'card-image' ) ); ?>
                            <?php else : ?>
                                <div style="aspect-ratio: 16/9; background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%);"></div>
                            <?php endif; ?>
                            <a href="<?php the_permalink(); ?>" class="sermon-play-btn">
                                <?php echo elevate_icon( 'play' ); ?>
                            </a>
                        </div>

                        <div class="card-body">
                            <?php if ( $series && ! is_wp_error( $series ) ) : ?>
                                <span class="sermon-series"><?php echo esc_html( $series[0]->name ); ?></span>
                            <?php endif; ?>

                            <h3 class="sermon-title"><?php the_title(); ?></h3>

                            <?php if ( $speakers && ! is_wp_error( $speakers ) ) : ?>
                                <p class="sermon-speaker"><?php echo esc_html( $speakers[0]->name ); ?></p>
                            <?php endif; ?>
                        </div>
                    </article>
                <?php endwhile; ?>
                <?php wp_reset_postdata(); ?>
            <?php else : ?>
                <!-- Sample Sermons (shown when no sermons exist) -->
                <?php foreach ( $sample_sermons as $index => $sermon ) : ?>
                    <article class="card sermon-card card-dark" data-animate>
                        <div style="position: relative;">
                            <img src="<?php echo esc_url( ELEVATE_URI . '/assets/images/sermon-1.jpg' ); ?>" alt="<?php echo esc_attr( $sermon['title'] ); ?>" class="card-image">
                            <a href="#" class="sermon-play-btn">
                                <?php echo elevate_icon( 'play' ); ?>
                            </a>
                        </div>

                        <div class="card-body">
                            <span class="sermon-series"><?php echo esc_html( $sermon['series'] ); ?></span>
                            <h3 class="sermon-title"><?php echo esc_html( $sermon['title'] ); ?></h3>
                            <p class="sermon-speaker"><?php echo esc_html( $sermon['speaker'] ); ?></p>
                        </div>
                    </article>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>

        <div class="flex justify-center" style="margin-top: 3rem;" data-animate>
            <a href="<?php echo esc_url( home_url( '/watch-sermons/' ) ); ?>" class="btn btn-accent">
                <?php esc_html_e( 'Browse All Sermons', 'elevate-church' ); ?>
                <?php echo elevate_icon( 'arrow-right' ); ?>
            </a>
        </div>
    </div>
</section>

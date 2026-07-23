<?php
/**
 * Live Stream Section Template Part
 *
 * @package Elevate_Church
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$youtube_channel = get_theme_mod( 'youtube_channel_id', '' );
?>

<section class="live-section section" id="watch">
    <div class="container">
        <div class="section-header" data-animate>
            <div class="live-badge">
                <span class="pulse"></span>
                <span><?php esc_html_e( 'Live Every Sunday', 'elevate-church' ); ?></span>
            </div>
            <h2 class="section-title" style="color: #fff;">
                <?php esc_html_e( 'Watch Live', 'elevate-church' ); ?>
            </h2>
            <p class="section-description" style="color: rgba(255,255,255,0.8);">
                <?php esc_html_e( 'Join the LPC family from anywhere. Worship with us online and stay connected throughout the week.', 'elevate-church' ); ?>
            </p>
        </div>

        <?php if ( ! empty( $youtube_channel ) ) : ?>
            <div class="video-container" data-animate>
                <iframe 
                    src="https://www.youtube.com/embed/live_stream?channel=<?php echo esc_attr( $youtube_channel ); ?>" 
                    title="<?php esc_attr_e( 'Live Stream', 'elevate-church' ); ?>"
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>
            <div class="flex justify-center gap-md" style="margin-top: 2rem;" data-animate>
                <a href="https://www.youtube.com/channel/<?php echo esc_attr( $youtube_channel ); ?>" class="btn btn-white" target="_blank" rel="noopener noreferrer">
                    <?php echo elevate_icon( 'youtube' ); ?>
                    <?php esc_html_e( 'Subscribe on YouTube', 'elevate-church' ); ?>
                </a>
            </div>
        <?php else : ?>
            <div class="video-container video-placeholder" data-animate>
                <img src="<?php echo esc_url( ELEVATE_URI . '/assets/images/sermon-1.jpg' ); ?>" alt="Watch London Pentecostal Church online">
                <div class="video-placeholder__overlay">
                    <h3>Online Worship &amp; Sermons</h3>
                    <p>Until the live stream is connected, visitors can watch recent sermons and stay engaged with the Word online.</p>
                    <a href="<?php echo esc_url( home_url( '/watch-sermons/' ) ); ?>" class="btn btn-white">
                        <?php echo elevate_icon( 'play' ); ?>
                        <?php esc_html_e( 'Watch Sermons', 'elevate-church' ); ?>
                    </a>
                </div>
            </div>
        <?php endif; ?>
    </div>
</section>

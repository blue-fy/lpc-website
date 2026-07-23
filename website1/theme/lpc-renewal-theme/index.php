<?php
/**
 * Main Index Template
 *
 * @package Elevate_Church
 */

get_header();
?>

<section class="section" style="padding-top: 8rem;">
    <div class="container">
        <div class="section-header">
            <h1 class="section-title">
                <?php
                if ( is_home() && get_option( 'page_for_posts' ) ) {
                    echo esc_html( get_the_title( get_option( 'page_for_posts' ) ) );
                } elseif ( is_archive() ) {
                    the_archive_title();
                } elseif ( is_search() ) {
                    printf( esc_html__( 'Search Results for: %s', 'elevate-church' ), get_search_query() );
                } else {
                    esc_html_e( 'Latest Posts', 'elevate-church' );
                }
                ?>
            </h1>
            <?php if ( is_archive() ) : ?>
                <p class="section-description"><?php the_archive_description(); ?></p>
            <?php endif; ?>
        </div>

        <?php if ( have_posts() ) : ?>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
                <?php while ( have_posts() ) : the_post(); ?>
                    <article class="card" data-animate>
                        <?php if ( has_post_thumbnail() ) : ?>
                            <a href="<?php the_permalink(); ?>">
                                <?php the_post_thumbnail( 'elevate-card', array( 'class' => 'card-image' ) ); ?>
                            </a>
                        <?php endif; ?>

                        <div class="card-body">
                            <h3 class="event-title">
                                <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
                            </h3>
                            <p class="section-description" style="font-size: 0.875rem;">
                                <?php echo esc_html( wp_trim_words( get_the_excerpt(), 20 ) ); ?>
                            </p>
                            <a href="<?php the_permalink(); ?>" class="btn btn-primary btn-sm">
                                <?php esc_html_e( 'Read More', 'elevate-church' ); ?>
                            </a>
                        </div>
                    </article>
                <?php endwhile; ?>
            </div>

            <!-- Pagination -->
            <div class="flex justify-center" style="margin-top: 3rem;">
                <?php
                the_posts_pagination( array(
                    'mid_size'  => 2,
                    'prev_text' => '&larr;',
                    'next_text' => '&rarr;',
                ) );
                ?>
            </div>
        <?php else : ?>
            <div class="card" style="text-align: center; padding: 3rem;">
                <h3><?php esc_html_e( 'No content found', 'elevate-church' ); ?></h3>
                <p class="section-description">
                    <?php esc_html_e( 'It seems we cannot find what you are looking for.', 'elevate-church' ); ?>
                </p>
            </div>
        <?php endif; ?>
    </div>
</section>

<?php
get_footer();

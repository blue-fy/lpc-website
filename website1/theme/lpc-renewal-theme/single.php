<?php
/**
 * Single Post Template
 *
 * @package Elevate_Church
 */

get_header();
?>

<article class="section" style="padding-top: 8rem;">
    <div class="container" style="max-width: 800px;">
        <?php while ( have_posts() ) : the_post(); ?>
            <header class="section-header" style="text-align: left; margin-bottom: 2rem;">
                <?php
                $categories = get_the_category();
                if ( $categories ) :
                ?>
                    <span class="section-badge"><?php echo esc_html( $categories[0]->name ); ?></span>
                <?php endif; ?>

                <h1 class="section-title" style="font-size: clamp(2rem, 4vw, 3rem);">
                    <?php the_title(); ?>
                </h1>

                <div class="event-meta" style="margin-top: 1rem;">
                    <span class="event-meta-item">
                        <?php echo elevate_icon( 'calendar' ); ?>
                        <?php echo esc_html( get_the_date() ); ?>
                    </span>
                    <span class="event-meta-item">
                        <?php echo elevate_icon( 'users' ); ?>
                        <?php the_author(); ?>
                    </span>
                </div>
            </header>

            <?php if ( has_post_thumbnail() ) : ?>
                <div class="card" style="margin-bottom: 2rem; overflow: hidden;">
                    <?php the_post_thumbnail( 'large', array( 'class' => 'card-image', 'style' => 'aspect-ratio: 21/9;' ) ); ?>
                </div>
            <?php endif; ?>

            <div class="entry-content" style="line-height: 1.8; font-size: 1.125rem;">
                <?php the_content(); ?>
            </div>

            <?php if ( get_the_tags() ) : ?>
                <div class="entry-tags" style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--color-border);">
                    <strong><?php esc_html_e( 'Tags:', 'elevate-church' ); ?></strong>
                    <?php the_tags( ' ', ', ' ); ?>
                </div>
            <?php endif; ?>

            <!-- Post Navigation -->
            <nav class="post-navigation" style="margin-top: 3rem; display: flex; justify-content: space-between; gap: 1rem;">
                <?php
                $prev_post = get_previous_post();
                $next_post = get_next_post();
                ?>
                <?php if ( $prev_post ) : ?>
                    <a href="<?php echo esc_url( get_permalink( $prev_post ) ); ?>" class="btn btn-outline">
                        &larr; <?php echo esc_html( wp_trim_words( $prev_post->post_title, 5 ) ); ?>
                    </a>
                <?php endif; ?>
                <?php if ( $next_post ) : ?>
                    <a href="<?php echo esc_url( get_permalink( $next_post ) ); ?>" class="btn btn-outline" style="margin-left: auto;">
                        <?php echo esc_html( wp_trim_words( $next_post->post_title, 5 ) ); ?> &rarr;
                    </a>
                <?php endif; ?>
            </nav>
        <?php endwhile; ?>
    </div>
</article>

<?php
get_footer();

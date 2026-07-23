<?php
/**
 * Page Template
 *
 * @package Elevate_Church
 */

get_header();
?>

<article class="section" style="padding-top: 8rem;">
    <div class="container">
        <?php while ( have_posts() ) : the_post(); ?>
            <header class="section-header">
                <h1 class="section-title"><?php the_title(); ?></h1>
            </header>

            <div class="entry-content">
                <?php the_content(); ?>
            </div>
        <?php endwhile; ?>
    </div>
</article>

<?php
get_footer();

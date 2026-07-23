<?php
/**
 * LPC Renewal Theme Functions
 *
 * @package Elevate_Church
 * @version 1.0.1
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

// Theme Constants
define( 'ELEVATE_VERSION', '1.0.1' );
define( 'ELEVATE_DIR', get_template_directory() );
define( 'ELEVATE_URI', get_template_directory_uri() );

/**
 * Theme Setup
 */
function elevate_church_setup() {
    // Add default posts and comments RSS feed links to head
    add_theme_support( 'automatic-feed-links' );

    // Let WordPress manage the document title
    add_theme_support( 'title-tag' );

    // Enable support for Post Thumbnails
    add_theme_support( 'post-thumbnails' );

    // Add custom image sizes
    add_image_size( 'elevate-hero', 1920, 1080, true );
    add_image_size( 'elevate-card', 600, 400, true );
    add_image_size( 'elevate-square', 600, 600, true );

    // Register navigation menus
    register_nav_menus( array(
        'primary'   => esc_html__( 'Primary Menu', 'elevate-church' ),
        'mobile'    => esc_html__( 'Mobile Menu', 'elevate-church' ),
        'footer'    => esc_html__( 'Footer Menu', 'elevate-church' ),
    ) );

    // HTML5 support
    add_theme_support( 'html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ) );

    // Custom logo support
    add_theme_support( 'custom-logo', array(
        'height'      => 80,
        'width'       => 200,
        'flex-width'  => true,
        'flex-height' => true,
    ) );

    // Gutenberg support
    add_theme_support( 'wp-block-styles' );
    add_theme_support( 'align-wide' );
    add_theme_support( 'responsive-embeds' );

    // Editor color palette
    add_theme_support( 'editor-color-palette', array(
        array(
            'name'  => esc_html__( 'Primary', 'elevate-church' ),
            'slug'  => 'primary',
            'color' => '#3b2f91',
        ),
        array(
            'name'  => esc_html__( 'Accent', 'elevate-church' ),
            'slug'  => 'accent',
            'color' => '#f59e0b',
        ),
        array(
            'name'  => esc_html__( 'Secondary', 'elevate-church' ),
            'slug'  => 'secondary',
            'color' => '#10b981',
        ),
        array(
            'name'  => esc_html__( 'Dark', 'elevate-church' ),
            'slug'  => 'dark',
            'color' => '#0c0a09',
        ),
        array(
            'name'  => esc_html__( 'Light', 'elevate-church' ),
            'slug'  => 'light',
            'color' => '#fafaf9',
        ),
    ) );

    // Editor font sizes
    add_theme_support( 'editor-font-sizes', array(
        array(
            'name' => esc_html__( 'Small', 'elevate-church' ),
            'size' => 14,
            'slug' => 'small',
        ),
        array(
            'name' => esc_html__( 'Normal', 'elevate-church' ),
            'size' => 16,
            'slug' => 'normal',
        ),
        array(
            'name' => esc_html__( 'Large', 'elevate-church' ),
            'size' => 20,
            'slug' => 'large',
        ),
        array(
            'name' => esc_html__( 'Extra Large', 'elevate-church' ),
            'size' => 28,
            'slug' => 'extra-large',
        ),
    ) );
}
add_action( 'after_setup_theme', 'elevate_church_setup' );

/**
 * Enqueue scripts and styles
 */
function elevate_church_scripts() {
    // Google Fonts
    wp_enqueue_style(
        'elevate-fonts',
        'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap',
        array(),
        null
    );

    // Main stylesheet
    wp_enqueue_style(
        'elevate-style',
        get_stylesheet_uri(),
        array(),
        ELEVATE_VERSION
    );

    // Custom JavaScript
    wp_enqueue_script(
        'elevate-scripts',
        ELEVATE_URI . '/assets/js/main.js',
        array(),
        ELEVATE_VERSION,
        true
    );

    // Localize script for AJAX
    wp_localize_script( 'elevate-scripts', 'elevateData', array(
        'ajaxUrl' => admin_url( 'admin-ajax.php' ),
        'nonce'   => wp_create_nonce( 'elevate_nonce' ),
    ) );
}
add_action( 'wp_enqueue_scripts', 'elevate_church_scripts' );

/**
 * Register widget areas
 */
function elevate_church_widgets_init() {
    register_sidebar( array(
        'name'          => esc_html__( 'Footer Widget 1', 'elevate-church' ),
        'id'            => 'footer-1',
        'description'   => esc_html__( 'Add widgets here.', 'elevate-church' ),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="widget-title footer-heading">',
        'after_title'   => '</h4>',
    ) );

    register_sidebar( array(
        'name'          => esc_html__( 'Footer Widget 2', 'elevate-church' ),
        'id'            => 'footer-2',
        'description'   => esc_html__( 'Add widgets here.', 'elevate-church' ),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="widget-title footer-heading">',
        'after_title'   => '</h4>',
    ) );

    register_sidebar( array(
        'name'          => esc_html__( 'Footer Widget 3', 'elevate-church' ),
        'id'            => 'footer-3',
        'description'   => esc_html__( 'Add widgets here.', 'elevate-church' ),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="widget-title footer-heading">',
        'after_title'   => '</h4>',
    ) );
}
add_action( 'widgets_init', 'elevate_church_widgets_init' );

/**
 * Custom Walker for Navigation Menu
 */
class Elevate_Nav_Walker extends Walker_Nav_Menu {
    public function start_el( &$output, $item, $depth = 0, $args = null, $id = 0 ) {
        $classes = empty( $item->classes ) ? array() : (array) $item->classes;
        $class_names = join( ' ', apply_filters( 'nav_menu_css_class', array_filter( $classes ), $item, $args, $depth ) );
        
        $output .= '<li class="' . esc_attr( $class_names ) . '">';
        
        $atts = array(
            'title'  => ! empty( $item->attr_title ) ? $item->attr_title : '',
            'target' => ! empty( $item->target ) ? $item->target : '',
            'rel'    => ! empty( $item->xfn ) ? $item->xfn : '',
            'href'   => ! empty( $item->url ) ? $item->url : '',
        );
        
        $attributes = '';
        foreach ( $atts as $attr => $value ) {
            if ( ! empty( $value ) ) {
                $attributes .= ' ' . $attr . '="' . esc_attr( $value ) . '"';
            }
        }
        
        $output .= '<a' . $attributes . '>';
        $output .= apply_filters( 'the_title', $item->title, $item->ID );
        $output .= '</a>';
    }
}

/**
 * Customizer additions
 */
function elevate_church_customize_register( $wp_customize ) {
    // Hero Section
    $wp_customize->add_section( 'elevate_hero', array(
        'title'    => esc_html__( 'Hero Section', 'elevate-church' ),
        'priority' => 30,
    ) );

    // Hero Title
    $wp_customize->add_setting( 'hero_title', array(
        'default'           => 'London Pentecostal Church',
        'sanitize_callback' => 'sanitize_text_field',
    ) );
    $wp_customize->add_control( 'hero_title', array(
        'label'   => esc_html__( 'Hero Title', 'elevate-church' ),
        'section' => 'elevate_hero',
        'type'    => 'text',
    ) );

    // Hero Subtitle
    $wp_customize->add_setting( 'hero_subtitle', array(
        'default'           => 'A vibrant, multicultural church family building a spiritual house for spiritual sacrifices across London and Essex.',
        'sanitize_callback' => 'sanitize_textarea_field',
    ) );
    $wp_customize->add_control( 'hero_subtitle', array(
        'label'   => esc_html__( 'Hero Subtitle', 'elevate-church' ),
        'section' => 'elevate_hero',
        'type'    => 'textarea',
    ) );

    // Hero Background Image
    $wp_customize->add_setting( 'hero_background', array(
        'default'           => '',
        'sanitize_callback' => 'esc_url_raw',
    ) );
    $wp_customize->add_control( new WP_Customize_Image_Control( $wp_customize, 'hero_background', array(
        'label'   => esc_html__( 'Hero Background Image', 'elevate-church' ),
        'section' => 'elevate_hero',
    ) ) );

    // Live Stream Section
    $wp_customize->add_section( 'elevate_livestream', array(
        'title'    => esc_html__( 'Live Stream', 'elevate-church' ),
        'priority' => 35,
    ) );

    // YouTube Channel ID
    $wp_customize->add_setting( 'youtube_channel_id', array(
        'default'           => '',
        'sanitize_callback' => 'sanitize_text_field',
    ) );
    $wp_customize->add_control( 'youtube_channel_id', array(
        'label'       => esc_html__( 'YouTube Channel ID', 'elevate-church' ),
        'description' => esc_html__( 'Enter your YouTube channel ID for live streams.', 'elevate-church' ),
        'section'     => 'elevate_livestream',
        'type'        => 'text',
    ) );

    // Contact Information Section
    $wp_customize->add_section( 'elevate_contact', array(
        'title'    => esc_html__( 'Contact Information', 'elevate-church' ),
        'priority' => 40,
    ) );

    // Church Address
    $wp_customize->add_setting( 'church_address', array(
        'default'           => 'Unit 3, 45 Smith Dorrien Road, London, SW18 1AQ',
        'sanitize_callback' => 'sanitize_textarea_field',
    ) );
    $wp_customize->add_control( 'church_address', array(
        'label'   => esc_html__( 'Address', 'elevate-church' ),
        'section' => 'elevate_contact',
        'type'    => 'textarea',
    ) );

    // Phone
    $wp_customize->add_setting( 'church_phone', array(
        'default'           => '020 8874 0454',
        'sanitize_callback' => 'sanitize_text_field',
    ) );
    $wp_customize->add_control( 'church_phone', array(
        'label'   => esc_html__( 'Phone Number', 'elevate-church' ),
        'section' => 'elevate_contact',
        'type'    => 'text',
    ) );

    // Email
    $wp_customize->add_setting( 'church_email', array(
        'default'           => 'info@londonpentecostal.org.uk',
        'sanitize_callback' => 'sanitize_email',
    ) );
    $wp_customize->add_control( 'church_email', array(
        'label'   => esc_html__( 'Email Address', 'elevate-church' ),
        'section' => 'elevate_contact',
        'type'    => 'email',
    ) );

    // Social Media Section
    $wp_customize->add_section( 'elevate_social', array(
        'title'    => esc_html__( 'Social Media', 'elevate-church' ),
        'priority' => 45,
    ) );

    $social_networks = array( 'facebook', 'instagram', 'youtube', 'twitter' );
    foreach ( $social_networks as $network ) {
        $wp_customize->add_setting( 'social_' . $network, array(
            'default'           => '',
            'sanitize_callback' => 'esc_url_raw',
        ) );
        $wp_customize->add_control( 'social_' . $network, array(
            'label'   => ucfirst( $network ) . ' URL',
            'section' => 'elevate_social',
            'type'    => 'url',
        ) );
    }
}
add_action( 'customize_register', 'elevate_church_customize_register' );

/**
 * Include additional functionality
 */
require_once ELEVATE_DIR . '/inc/template-functions.php';

/**
 * Register Custom Post Types
 */
function elevate_register_post_types() {
    // Events Post Type
    register_post_type( 'elevate_event', array(
        'labels' => array(
            'name'               => esc_html__( 'Events', 'elevate-church' ),
            'singular_name'      => esc_html__( 'Event', 'elevate-church' ),
            'add_new'            => esc_html__( 'Add New Event', 'elevate-church' ),
            'add_new_item'       => esc_html__( 'Add New Event', 'elevate-church' ),
            'edit_item'          => esc_html__( 'Edit Event', 'elevate-church' ),
            'new_item'           => esc_html__( 'New Event', 'elevate-church' ),
            'view_item'          => esc_html__( 'View Event', 'elevate-church' ),
            'search_items'       => esc_html__( 'Search Events', 'elevate-church' ),
            'not_found'          => esc_html__( 'No events found', 'elevate-church' ),
            'not_found_in_trash' => esc_html__( 'No events found in Trash', 'elevate-church' ),
        ),
        'public'       => true,
        'has_archive'  => true,
        'menu_icon'    => 'dashicons-calendar-alt',
        'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt' ),
        'rewrite'      => array( 'slug' => 'events' ),
        'show_in_rest' => true,
    ) );

    // Sermons Post Type
    register_post_type( 'elevate_sermon', array(
        'labels' => array(
            'name'               => esc_html__( 'Sermons', 'elevate-church' ),
            'singular_name'      => esc_html__( 'Sermon', 'elevate-church' ),
            'add_new'            => esc_html__( 'Add New Sermon', 'elevate-church' ),
            'add_new_item'       => esc_html__( 'Add New Sermon', 'elevate-church' ),
            'edit_item'          => esc_html__( 'Edit Sermon', 'elevate-church' ),
            'new_item'           => esc_html__( 'New Sermon', 'elevate-church' ),
            'view_item'          => esc_html__( 'View Sermon', 'elevate-church' ),
            'search_items'       => esc_html__( 'Search Sermons', 'elevate-church' ),
            'not_found'          => esc_html__( 'No sermons found', 'elevate-church' ),
            'not_found_in_trash' => esc_html__( 'No sermons found in Trash', 'elevate-church' ),
        ),
        'public'       => true,
        'has_archive'  => true,
        'menu_icon'    => 'dashicons-microphone',
        'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt' ),
        'rewrite'      => array( 'slug' => 'sermons' ),
        'show_in_rest' => true,
    ) );

    // Community Groups Post Type
    register_post_type( 'elevate_group', array(
        'labels' => array(
            'name'               => esc_html__( 'Groups', 'elevate-church' ),
            'singular_name'      => esc_html__( 'Group', 'elevate-church' ),
            'add_new'            => esc_html__( 'Add New Group', 'elevate-church' ),
            'add_new_item'       => esc_html__( 'Add New Group', 'elevate-church' ),
            'edit_item'          => esc_html__( 'Edit Group', 'elevate-church' ),
            'new_item'           => esc_html__( 'New Group', 'elevate-church' ),
            'view_item'          => esc_html__( 'View Group', 'elevate-church' ),
            'search_items'       => esc_html__( 'Search Groups', 'elevate-church' ),
            'not_found'          => esc_html__( 'No groups found', 'elevate-church' ),
            'not_found_in_trash' => esc_html__( 'No groups found in Trash', 'elevate-church' ),
        ),
        'public'       => true,
        'has_archive'  => true,
        'menu_icon'    => 'dashicons-groups',
        'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt' ),
        'rewrite'      => array( 'slug' => 'groups' ),
        'show_in_rest' => true,
    ) );

    // Branch Locations Post Type
    register_post_type( 'elevate_branch', array(
        'labels' => array(
            'name'               => esc_html__( 'Branches', 'elevate-church' ),
            'singular_name'      => esc_html__( 'Branch', 'elevate-church' ),
            'add_new'            => esc_html__( 'Add New Branch', 'elevate-church' ),
            'add_new_item'       => esc_html__( 'Add New Branch', 'elevate-church' ),
            'edit_item'          => esc_html__( 'Edit Branch', 'elevate-church' ),
            'new_item'           => esc_html__( 'New Branch', 'elevate-church' ),
            'view_item'          => esc_html__( 'View Branch', 'elevate-church' ),
            'search_items'       => esc_html__( 'Search Branches', 'elevate-church' ),
            'not_found'          => esc_html__( 'No branches found', 'elevate-church' ),
            'not_found_in_trash' => esc_html__( 'No branches found in Trash', 'elevate-church' ),
        ),
        'public'       => true,
        'has_archive'  => true,
        'menu_icon'    => 'dashicons-location',
        'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt' ),
        'rewrite'      => array( 'slug' => 'branches' ),
        'show_in_rest' => true,
    ) );
}
add_action( 'init', 'elevate_register_post_types' );

/**
 * Register Custom Taxonomies
 */
function elevate_register_taxonomies() {
    // Event Categories
    register_taxonomy( 'event_category', 'elevate_event', array(
        'labels' => array(
            'name'          => esc_html__( 'Event Categories', 'elevate-church' ),
            'singular_name' => esc_html__( 'Event Category', 'elevate-church' ),
        ),
        'hierarchical' => true,
        'rewrite'      => array( 'slug' => 'event-category' ),
        'show_in_rest' => true,
    ) );

    // Sermon Series
    register_taxonomy( 'sermon_series', 'elevate_sermon', array(
        'labels' => array(
            'name'          => esc_html__( 'Sermon Series', 'elevate-church' ),
            'singular_name' => esc_html__( 'Series', 'elevate-church' ),
        ),
        'hierarchical' => true,
        'rewrite'      => array( 'slug' => 'series' ),
        'show_in_rest' => true,
    ) );

    // Sermon Speakers
    register_taxonomy( 'sermon_speaker', 'elevate_sermon', array(
        'labels' => array(
            'name'          => esc_html__( 'Speakers', 'elevate-church' ),
            'singular_name' => esc_html__( 'Speaker', 'elevate-church' ),
        ),
        'hierarchical' => false,
        'rewrite'      => array( 'slug' => 'speaker' ),
        'show_in_rest' => true,
    ) );

    // Group Types
    register_taxonomy( 'group_type', 'elevate_group', array(
        'labels' => array(
            'name'          => esc_html__( 'Group Types', 'elevate-church' ),
            'singular_name' => esc_html__( 'Group Type', 'elevate-church' ),
        ),
        'hierarchical' => true,
        'rewrite'      => array( 'slug' => 'group-type' ),
        'show_in_rest' => true,
    ) );
}
add_action( 'init', 'elevate_register_taxonomies' );

/**
 * Flush rewrite rules on theme activation
 */
function elevate_rewrite_flush() {
    elevate_register_post_types();
    elevate_register_taxonomies();
    flush_rewrite_rules();
}
add_action( 'after_switch_theme', 'elevate_rewrite_flush' );

<?php
function load_scripts()
{
    wp_enqueue_style('bootstrap', get_template_directory_uri() . '/dist/css/plugin.min.css', array(), null, 'all');
    wp_enqueue_style('main', get_template_directory_uri() . '/dist/css/style.css', array(), null, 'all');

    wp_enqueue_script('bootstrap-js', get_template_directory_uri() . '/dist/js/plugins.min.js', array('jquery'), null, true);
    wp_enqueue_script('main', get_template_directory_uri() . '/dist/js/main.min.js', array(), null, true);
}
add_action('wp_enqueue_scripts', 'load_scripts');

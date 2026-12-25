<?php
add_theme_support('html5', array('comment-list', 'comment-form', 'search-form', 'gallery', 'caption'));
add_theme_support('title-tag');
add_theme_support('custom-header');
add_theme_support('post-thumbnails');
add_theme_support('custom-logo', array(
    'width'  => '200',
    'height' => '110',
    'flex-height'          => true,
    'flex-width'           => true,
    'header-text'          => array('site-title', 'site-description'),
));

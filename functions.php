<?php
require get_template_directory() . '/core/clean.php';
require get_template_directory() . '/core/customizer.php';
require get_template_directory() . '/core/enqueue.php';
require get_template_directory() . '/core/menus.php';
require get_template_directory() . '/core/support.php';



// Registrando Sidebar
if (function_exists('register_sidebar')) {
    register_sidebar(
        array(
            'name' => 'Barra Lateral 1',
            'id'   => 'sidebar-1',
            'description' => 'Barra lateral da página home',
            'before_widget' => '<div class="widget-wrapper">',
            'after_widget' => '</div>',
            'before_title' => '<h2 class="widget_titulo">',
            'after_title' => '</h2>',
        )
    );
    register_sidebar(
        array(
            'name' => 'Barra Lateral 2',
            'id'   => 'sidebar-2',
            'description' => 'Barra lateral da página blog',
            'before_widget' => '<div class="widget-wrapper">',
            'after_widget' => '</div>',
            'before_title' => '<h2 class="widget_titulo">',
            'after_title' => '</h2>',
        )
    );
    register_sidebar(
        array(
            'name' => 'Redes Sociais',
            'id'   => 'redes-sociais',
            'description' => 'Widget para redes sociais',
            'before_widget' => '<div class="widget-wrapper">',
            'after_widget' => '</div>',
            'before_title' => '<h2 class="widget_titulo">',
            'after_title' => '</h2>',
        )
    );
}
// Alterar o numero de itens por página no blog
function num_itens_blog($query)
{
    if (is_admin() || !$query->is_main_query())
        return;
    // Pagina Blog
    if (is_home()) {
        $query->set('posts_per_page', 2);
        return;
    }
}
add_action('pre_get_posts', 'num_itens_blog', 1);


// Shortcodes para mostrar telefone na página de contato
function mostra_telefone()
{
    // Função para verificar se está acessando celular
    if (wp_is_mobile()) {
        $resultado = '<div class="telefone"><p>Ligue agora: <a href="tel:1535322163">(15)3532-2163 </a></p></div>';
    }
    return $resultado;
}
add_shortcode('meutelefone', 'mostra_telefone');

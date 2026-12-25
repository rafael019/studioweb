const gulp = require('gulp');
const gulpSass = require('gulp-sass')(require('sass'));
const nodeSass = require('sass');
const browserSync = require('browser-sync').create();
const concat = require('gulp-concat');
const babel = require('gulp-babel');
const uglify = require('gulp-uglify');
const postcss = require('gulp-postcss');
const minifyCSS = require('gulp-clean-css');
const autoprefixer = require('autoprefixer');
const newer = require('gulp-newer');

// Compila Sass e envia para pasta dist/asses/css
function buildSass() {
  return gulp
    .src('src/scss/**/*.scss')
    .pipe(gulpSass({ outputStyle: 'compressed' }))
    .pipe(postcss([autoprefixer()]))
    .pipe(gulp.dest('dist/css/'))
    .pipe(browserSync.stream()); // Depois de compilar da o Reload da Página
}
gulp.task('sass', buildSass);

function pluginCSS() {
  return gulp.src(['./node_modules/bootstrap/dist/css/bootstrap.min.css']).pipe(concat('plugin.min.css')).pipe(minifyCSS()).pipe(gulp.dest('dist/css/')).pipe(browserSync.stream());
}
exports.pluginCSS = pluginCSS;

// Função que junta todos os arquivos .js
function gulpJS() {
  return gulp
    .src('src/js/*.js')
    .pipe(concat('main.min.js'))
    .pipe(
      babel({
        presets: ['@babel/env'],
      }), // Adicionar compatibilidade com Browsers Antigos
    )
    .pipe(uglify())
    .pipe(gulp.dest('dist/js/'))
    .pipe(browserSync.stream());
}

exports.gulpJS = gulpJS;

// Import plugins externos JS como Bootstrap e Owlcarousel
function pluginJS() {
  return gulp.src(['./node_modules/bootstrap/dist/js/bootstrap.min.js']).pipe(concat('plugins.min.js')).pipe(uglify()).pipe(gulp.dest('dist/js/')).pipe(browserSync.stream());
}

exports.pluginJS = pluginJS;

// Função que otimiza as imagens
async function optimizeImages() {
  const { default: imagemin } = await import('gulp-imagemin');
  return gulp.src('src/img/**/*.{jpg,jpeg,png,gif,svg}').pipe(newer('dist/img')).pipe(imagemin()).pipe(gulp.dest('dist/img'));
}

exports.optimizeImages = optimizeImages;

// Iniciar o Browser e faz o Live Reload
function browser() {
  browserSync.init({
    proxy: 'http://studioweb.test',
  });
}
exports.browser = browser;

// Monitora a Pasta src/ e arquivos .php, quando altera algum estilo o mesmo compila o Sass automaticamente
function watch() {
  gulp.watch('src/scss/**/*.scss', buildSass);
  gulp.watch('src/js/*.js', gulpJS);
  gulp.watch('src/js/*.js', pluginJS);
  gulp.watch('./**/*.php').on('change', browserSync.reload);
}

exports.watch = watch;

exports.default = gulp.parallel(watch, browser, buildSass, pluginCSS, pluginJS, gulpJS, optimizeImages);

exports.build = gulp.series(buildSass, pluginCSS, pluginJS, gulpJS, optimizeImages);

$(function() {
  $('html,body').animate({ scrollTop: 0 }, '1');
});

$(function () {
  $('.js-btn').on('click', function () {
    $('.navigation , .btn-line , .nav-var').toggleClass('open');
  });

  //メニュー内のリンクをクリックしたらナビが閉じる
  $('#menu a').on('click',function() {
    $('.navigation , .btn-line , .nav-var').removeClass('open');
  });
});


  $(window).on('load resize', function() {
    var winW = $(window).width();
    var devW = 800;
    if (winW <= devW) {
      $('.menu-img').bgSwitcher({
        images: ['img/2209_new_hyotan_web_menu01_sp.jpg','img/2209_new_hyotan_web_menu02_sp.jpg'],
        interval:3000,
    });
    } else {
      $('.menu-img').bgSwitcher({
        images: ['img/2209_new_hyotan_web_menu01_pc.jpg','img/2209_new_hyotan_web_menu02_pc.jpg'],
    });
  }
  });

  $(window).on('load resize', function() {
    var winW = $(window).width();
    var devW = 800;
    if (winW <= devW) {
      $('.about-img').bgSwitcher({
        images: ['img/2209_new_hyotan_web_artisan01_sp.jpg','img/2209_new_hyotan_web_artisan02_sp.jpg'],
    });
    } else {
      $('.about-img').bgSwitcher({
        images: ['img/2209_new_hyotan_web_artisan01_pc.jpg','img/2209_new_hyotan_web_artisan02_pc.jpg'],
    });
  }
  });
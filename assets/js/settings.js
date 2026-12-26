//スクロールでヘッダー効果
var myHeader = $('.hdCmn');
var winScrollTop = 0;	
var topBtn = $('#page-top');	

//TOP対応
$(window).on('load',function(){
	var topHeader = $('.hdTop');
	if (document.URL.match('index.html')){
		$(window).scroll(function () {
			var windowWidth = $(window).width();
			var navPos = $('.hero_menu').offset().top; // メニューの位置
			var navHeight = $('.hero_menu').outerHeight(); // メニューの高さ
			if( windowWidth > 900 ){
				if ( $(this).scrollTop() > navPos) {
					topHeader.addClass('hdTopShow');
				} else {
					topHeader.removeClass('hdTopShow');
				}
			}
		});
	}
});


$(window).scroll(function () {
    if ( $(this).scrollTop() > 0) {
	    myHeader.addClass('fixedHd');
    } else {
        myHeader.removeClass('fixedHd');
    }
    if ($(this).scrollTop() > 600) {
		topBtn.fadeIn();
	} else {
		topBtn.fadeOut();
	}
});


// 画像遅延
$(function () {
	$( 'img.lazy' ).lazyload({
		threshold : 400,
		effect : 'fadeIn',
		effect_speed: 1000,
		event : "scroll",
		failure_limit: 1,
		placeholder : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVQI12NgYAAAAAMAASDVlMcAAAAASUVORK5CYII="
	});  
});

// モーダルメニュー
$(function () {	
	var $body = $('body');
    $('#hdBtn').on('click', function () {
        $body.toggleClass('openModal');
        $(this).toggleClass('active');
        $('#hdMenu').toggleClass('active');
    });
});


 // 折りたたみ
$('.acrdBox h2').on('click', function() {
    $(this).parent().find('.acrd_cont').slideToggle(300);
    $(this).parent().parent().toggleClass('active');
});

document.addEventListener('DOMContentLoaded', function () {

  fetch('/common/footer.html')
    .then(response => {
      console.log('ステータス:', response.status);
      console.log('取得URL:', response.url);

      if (!response.ok) {
        throw new Error('フッターの読み込みに失敗しました');
      }

      return response.text();
    })
    .then(data => {
      document.getElementById('footer').innerHTML = data;
    })
    .catch(error => {
      console.error(error);
    });

});
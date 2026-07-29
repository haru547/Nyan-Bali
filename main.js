// スムーズスクロール

$(function () {
  /*=================================================
  スムーススクロール
  ===================================================*/
  // ページ内のリンクをクリックした時に動作する
  $('a[href^="#"]').click(function () {
    // クリックしたaタグのリンクを取得
    let href = $(this).attr("href");
    // ジャンプ先のid名をセット hrefの中身が#もしくは空欄なら,htmlタグをセット
    let target = $(href == "#" || href == "" ? "html" : href);
    // ページトップからジャンプ先の要素までの距離を取得
    let position = target.offset().top;
    // animateでスムーススクロールを行う   ページトップからpositionだけスクロールする
    // 600はスクロール速度で単位はミリ秒  swingはイージングのひとつ
    $("html, body").animate({ scrollTop: position }, 600, "swing");
    // urlが変化しないようにfalseを返す
    return false; 
  });
});


// Inview

 $(window).scroll(function () {
    // fadeinクラスに対して順に処理を行う
    $(".fadein").each(function () {
      // スクロールした距離
      let scroll = $(window).scrollTop();
      // fadeinクラスの要素までの距離
      let target = $(this).offset().top;
      // 画面の高さ
      let windowHeight = $(window).height();
      // fadeinクラスの要素が画面下にきてから200px通過した
      // したタイミングで要素を表示
      if (scroll > target - windowHeight + 200) {
        $(this).css("opacity", "1");
        $(this).css("transform", "translateY(0)");
      }
    });
  });

  
$(function () {
  /*=================================================
  ハンバーガーメニュー
  ===================================================*/
  $(".toggle_btn").on("click", function () {
    // headerにopenクラスがあるか判定する
    if ($("header").hasClass("open")) {
      // headerにopenクラスが存在する場合、openクラスを削除する
      $("header").removeClass("open");
    } else {
      // headerにopenクラスが存在しない場合、openクラスを加える
      $("header").addClass("open");
    }
  });

  // メニューが表示されている時に画面をクリックした場合
  $(".header-mask").on("click", function () {

    $("header").removeClass("open");
  });

  // メニュータイトルをクリックしたときにもopenを消す処理

  $(".menu-title a").on("click", function () {

    $("header").removeClass("open");
  });
});



// 猫のProfile詳細ボタン

const buttonClose = document.querySelector(".modal-close");
const modal = document.getElementById("modal");
const modalMask = document.getElementById("modal-mask");

// モーダルを開く
document.querySelectorAll(".modal-open").forEach(button => {
  button.addEventListener("click", () => {
    current = Number(button.parentElement.dataset.index);
    showCat(current);

    modal.style.display = "block";
    modalMask.style.display = "block";
  });
});

// モーダルを閉じる
buttonClose.addEventListener("click", () => {
  modal.style.display = "none";
  modalMask.style.display = "none";
});

// 黒いマスクをクリックで閉じる
modalMask.addEventListener("click", () => {
  modal.style.display = "none";
  modalMask.style.display = "none";
});

// モーダルプロフィール左右に送るボタン
$(".to-right").on("click", function(){

    current++;

    if(current >= cats.length){
        current = 0;
    }

    showCat(current);

});

$(".to-left").on("click", function(){

    current--;

    if(current < 0){
        current = cats.length - 1;
    }

    showCat(current);

});

// 猫図鑑

const cats = [
  {
    name: "メラティ",
    type: "ラグドール",
    favorite: "窓辺のクッション",
    image: "./image/正方形Melatiラグドール.jpg",
    text: "穏やかで優しく..."
  },

  {
    name: "ブラン",
    type: "ロシアンブルー",
    favorite: "受付カウンター",
    image: "./image/正方形Bintangメインクーン.jpg",
    text: "..."
  },

  {
    name: "ビンタン",
    type: "メインクーン",
    favorite: "キャットタワー",
    image: "./image/正方形Bulanロシアンブルー.jpg",
    text: "..."
  },

  // 以下7匹
];


let current = 0;

// モーダルを書き換える関数を作る
function showCat(index){

  $(".page-number").text(`${index + 1}/${cats.length}`);

  $(".modal-img img").attr("src", cats[index].image);

  $(".cat-name").text(cats[index].name);

  $(".cat-type").text(cats[index].type);

  $(".cat-favorite").text(cats[index].favorite);

  $(".cat-text").text(cats[index].text);

}

// スクロールスパイ
// ページをスクロールするたびに処理を実行
$(window).scroll(function () {

  // 現在のスクロール量（ページの上から何pxスクロールしたか）を取得
  let scroll = $(window).scrollTop();

  // ページ内のすべてのsectionを順番に処理する
  $("section[id]").each(function () {

    // sectionのページ上部からの位置を取得
    let target = $(this).offset().top;

    // スクロール位置がsectionの少し手前（200px前）まで来たら
    if (scroll >= target - 200) {

      // 現在表示されているsectionのidを取得
      // 例："about-us"、"menu"
      let id = $(this).attr("id");

      // すべてのメニューからactiveクラスを外す
      $(".header-menu li").removeClass("active");

      // idと同じhrefを持つリンクを探し、
      // 一番近いliにactiveクラスを付ける
      $('.header-menu a[href="#' + id + '"]')
        .closest("li")
        .addClass("active");
    }

  });

});

  
  /*=================================================
  PICK UP スライダー
  ===================================================*/
  // カルーセル用 jQueryプラグイン「slick」の設定
  // マニュアル：https://kenwheeler.github.io/slick/
  $(".slide-items").slick({
    arrows: false,
    centerMode: true,
    centerPadding: "100px",
    slidesToShow: 3,
    autoplay: true,
    autoplaySpeed: 1000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          centerPadding: "50px",
          slidesToShow: 1,
        },
      },
    ],
  });


  // メニューのタブ切り替え
  'use strict';
  {
    const tabItems = document.querySelectorAll('.tab-title li');
    const contents = document.querySelectorAll('.menu-item');

    tabItems.forEach(clickItem =>{
      // タブ切り替えの設定
      clickItem.addEventListener('click', e=>{
        e.preventDefault();

        tabItems.forEach(item =>{
          item.classList.remove('select')
        });
        clickItem.classList.add('select');

        // .menu-itemの設定

        contents.forEach(content =>{
          content.classList.remove('select');

        });

        // 選択したタブとメニュー内容をリンクさせる
        document.getElementById(clickItem.dataset.id).classList.add('select')
      });
    })
  }
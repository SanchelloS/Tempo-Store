$(document).ready(function () {
  AOS.init({
    duration: 800,
    easing: "ease-in-out",
    once: true,
  });

  $("img.lazyload").each(function () {
    var img = $(this);
    img.attr("data-src", img.attr("src"));
    img.removeAttr("src");
  });

  $('.card').each(function (index) {
    setTimeout(() => {
      $(this).addClass('visible');
    }, index * 100);
  });
});

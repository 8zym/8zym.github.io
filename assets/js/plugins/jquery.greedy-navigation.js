/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav button');
var $vlinks = $('#site-nav .visible-links');
var $hlinks = $('#site-nav .hidden-links');

function updateNav() {
  if (!$nav.length || !$vlinks.length || $nav.width() <= 0) return;

  // Restore the original order before measuring the new viewport.
  $hlinks.children().appendTo($vlinks);
  $btn.addClass('hidden').removeClass('close').attr('aria-expanded', 'false');
  $hlinks.addClass('hidden');

  var availableSpace = $nav.width();
  while ($vlinks.width() > availableSpace && $vlinks.children().length > 1) {
    $btn.removeClass('hidden');
    availableSpace = $nav.width() - $btn.outerWidth() - 30;
    $vlinks.children().last().prependTo($hlinks);
  }
  $btn.attr('count', $hlinks.children().length);
}

// Window listeners

$(window).resize(function() {
  updateNav();
});

$btn.on('click', function() {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close').attr('aria-expanded', !$hlinks.hasClass('hidden'));
});

$nav.on('click', 'a', function() {
  $hlinks.addClass('hidden');
  $btn.removeClass('close').attr('aria-expanded', 'false');
});

updateNav();

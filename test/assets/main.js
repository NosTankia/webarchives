$(function() {

var API_URL = 'public_test.js';
var API_REQUEST_PERIOD = 15000;

var $blocks = $('.block');
var langs = ['ru', 'en'];
var blocks = langs.map(function(lang, i) {
  return {
    lang: lang,
    container: $blocks.filter('.' + lang).find('.block-releases')
  };
});

var i18n = {
  server: {
    ru: 'Сервер',
    en: 'Server'
  }
};

var ClientType = {
  FLASH: 'FLASH',
  HTML5: 'HTML5'
};



function createClientUrl(clientType, domain, lang) {
  var baseUrl = 'https://' + domain + '%PLACEHOLDER%' + 'config=https://c1.'
    + domain + '/config.xml&locale=' + lang + '&lang=' + lang;

  var partFlash = '/flash/index.html?';
  var partHtml = '/desktop/index.html?resources=../resources&';

  switch (clientType) {
    case ClientType.FLASH:
      return baseUrl.replace('%PLACEHOLDER%', partFlash);
    case ClientType.HTML5:
      return baseUrl.replace('%PLACEHOLDER%', partHtml);
  }
}

function createReleaseBlock(releaseInfo, index, lang) {
  var template = [
    '<div class="release-block"><span class="server-label">',
    i18n.server[lang] + ' ' + index + ': ',
    releaseInfo.UserCount,
    '<span class="userpic-holder"><i class="icon-userpic"></i></span></span>',
    '<a class="client-button" href="' + createClientUrl(ClientType.FLASH, releaseInfo.Domain, lang) + '">',
    ClientType.FLASH,
    '</a>',
    '<a class="client-button" href="' + createClientUrl(ClientType.HTML5, releaseInfo.Domain, lang) + '">',
    ClientType.HTML5,
    '</a>',
    '</div>'
  ].join('');
  return $(template);
}

function tick() {
    $.getJSON("/save_tests.php");
  $.getJSON(API_URL + '?v=' + Date.now(), function(releases) {
    blocks.forEach(function(_block) {
      _block.container.empty();
      $.each(releases, function(index, releaseInfo) {
        _block.container.append(createReleaseBlock(releaseInfo, index + 1, _block.lang));
      });
    });
  });
}

tick();
window.setInterval(tick, API_REQUEST_PERIOD);
});
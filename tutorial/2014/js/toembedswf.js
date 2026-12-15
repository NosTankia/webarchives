/**
 * Created by pazdnikov on 05.04.17.
 */
var gameLaunched = function () {
    TOembedSWF.removeFallBack();
}
var TOembedSWF = {
    $SWF: null,
    fileURL: '',
    $parent: null,
    $fallback: false,
    width: '100%',
    height: '100%',
    flashvars: {},
    params: {},
    attributes: {},
    initial: {},
    isIE: false,
    lang: 'en',
    texts: {
        ru: '<p>Для игры требуется Adobe Flash Player. <a href="//www.adobe.com/go/getflashplayer">Установить</a>.</p>' +
        '<p>Хотя нет, не устанавливай. Мы уверены, что у тебя он уже установлен.' +
        '<br>Просто кликни в любое место экрана, чтобы включить плагин Adobe Flash Player и начни громить вражеские танки ;)</p>',
        en: "<p>Adobe Flash Player is required. <a href= '//www.adobe.com/go/getflashplayer'>Install</a>.</p>" +
        "<p>Actually, no, don\'t install it. We\'re sure that you already have it installed." +
        "<br>Just click anywhere on the page to run the Adobe Flash Player Plugin and start blasting enemy tanks ;)</p>",
        de: "<p>Für das Spiel ist Adobe Flash Player notwendig. <a href= '//www.adobe.com/go/getflashplayer'>Installieren</a>.</p>" +
        "<p>Obwohl...nein, nicht installieren. Wir sind sicher, dass du den Adobe Flash Player bereits installiert hast." +
        "<br>Klicke einfach auf eine beliebige Stelle des Fenster, um das Plugin zu aktivieren. Und schon kannst du die gegnerischen Panzer zerstören ;)</p>",
        pl: "<p>Adobe Flash Player jest wymagany. <a href= '//www.adobe.com/go/getflashplayer'>Zainstaluj</a>.</p>" +
        "<p>W zasadzie, to nie instaluj go. Jesteśmy prawie pewni, że go już posiadasz zainstalowanego. " +
        "<br>Kliknij gdziekolwiek na stronie, aby uruchomić Plugin Adobe Flash Player i rozpocznij masakrowanie wrogich czołgów ;)</p>",
        es: "<p>Adobe Flash Player es necesario. <a href= '//www.adobe.com/go/getflashplayer'>Instalar</a>.</p>" +
        "<p>En realidad, no, no lo instales. Estamos seguros que ya lo tienes instalado." +
        "<br>Solo haz clic en cualquier parte de la página para hacer correr el Plugin de Adobe Flash y comenzar a destrozar tanques enemigos ;)</p>",
        pt: "<p>É necessário o Adobe Flash. <a href= '//www.adobe.com/go/getflashplayer'>Instale</a>.</p>" +
        "<p>Na verdade não, não o instale. Nós temos a certeza de que você já o instalou. " +
        "<br>Apenas clique em qualquer lugar na página para executar o plugin do Adobe Flash e comece a destruir os tanques inimigos ;)</p>",
        zh: "<p>Adobe Flash Player is required. <a href= '//www.adobe.com/go/getflashplayer'>Install</a>.</p>" +
        "<p>Actually, no, don\'t install it. We\'re sure that you already have it installed." +
        "<br>Just click anywhere on the page to run the Adobe Flash Player Plugin and start blasting enemy tanks ;)</p>"
    },
    init: function (fileURL, parentId, width, height, flashvars, params, attributes) {
        var self = this;
        jQuery(document).ready(function ($) {
            self.lang = globalLang || 'en';
            self.fileURL = fileURL;
            self.$parent = $('#' + parentId);
            self.width = width || '100%';
            self.height = height || '100%';
            self.flashvars = flashvars || {};
            self.params = params || {};
            self.attributes = attributes || {};
            self.createFallback();
            self.detectIE();
            self.prepareParams();
            self.render();
            self.runFallback();
        });
    },
    createFallback: function () {
        var self = this;
        self.$fallback = $('<div/>').attr({'id': 'tonoflash'}).html('<img src="/images/fp.gif">');
        $('body').append(self.$fallback);
        self.$fallback.hide().append(self.texts[self.lang]);
    },
    detectIE: function () {
        var self = this;
        self.isIE = (navigator.appName == 'Microsoft Internet Explorer' ||
        !!(navigator.userAgent.match(/Trident/) ||
        navigator.userAgent.match(/rv:11/)) ||
        (typeof $.browser !== "undefined" && $.browser.msie));
    },
    prepareParams: function () {
        var self = this;
        self.initial = {
            width: self.width,
            height: self.height
        }
        $.extend(self.initial, self.attributes);
        if (navigator.userAgent.toLowerCase().indexOf('firefox') > -1) {  // только для FF
            flashvars['preloadbattleresources'] = true;
            flashvars['baseurl'] = document.location.href.replace(document.location.hash, '');
            flashvars['hashparams'] = document.location.hash.substr(1).replace('&', '|');
        }
        self.params['flashvars'] = decodeURIComponent($.param(self.flashvars));
        if (self.isIE) {
            self.initial['classid'] = 'clsid:D27CDB6E-AE6D-11cf-96B8-444553540000';
            self.params['movie'] = self.fileURL;
        } else {
            self.initial['type'] = 'application/x-shockwave-flash';
            self.initial['data'] = self.fileURL;
        }
    },
    render: function () {
        var self = this;
        if (self.isIE) {
            self.renderSWFIE();
        } else {
            self.renderSWF();
        }
    },
    renderSWFIE: function () {
        var self = this;
        var SWF = '<object';
        for (var attr in self.initial) {
            SWF += ' ' + attr + '="' + self.initial[attr] + '"';
        }
        SWF += " style='z-index: 1000'>";
        for (var param in self.params) {
            SWF += '<param name="' + param + '" value="' + self.params[param] + '"></param>';
        }
        SWF += "</object>";
        self.$parent.replaceWith(SWF);
        self.$SWF = $('object');
    },
    renderSWF: function () {
        var self = this;
        self.$SWF = $('<object/>').attr(self.initial);
        for (var param in self.params) {
            self.$SWF.append($('<param/>').attr({
                name: param,
                value: self.params[param]
            }));
        }
        self.$parent.replaceWith(self.$SWF);
    },
    removeFallBack: function () {
        var self = this;
        self.$fallback.remove();
        self.$fallback = false;
    },
    runFallback: function () {
        var self = this;
        setTimeout(function () {
            if (self.$fallback) {
                self.$fallback.show().css({'z-index': 1010});
                self.$SWF.css({'z-index': 1000});
            }
        }, 250);
    }
};

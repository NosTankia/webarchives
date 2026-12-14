/**
 * Created by pazdnikov on 05.04.17.
 */

var gameLaunched = function () {
    TOembedSWF.removeFallBack();
}
var once = true;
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
            for(var i = 0; i < 100; i ++) {
                $( ".logo_start_btn.btn1" ).animate({ opacity: 0.8 }, 300 );
                $( ".logo_start_btn.btn1" ).animate({ opacity: 0.2 }, 300 );
                $( ".logo_start_btn.btn1" ).animate({ opacity: 0.8 }, 300 );
            }
        });
    },
    setGa: function() {
        var _gaq = _gaq || [];
        _gaq.push(['_setAccount', 'UA-2354052-9']);
        _gaq.push(['_setDomainName', 'tankionline.com']);
        _gaq.push(['_trackPageview']);
        _gaq.push(['_setVisitorCookieTimeout', 10368000000]);
        setTimeout('_gaq.push([\'_trackEvent\', \'NoBounce\', \'Over 15 seconds\'])', 15000);
        (function () {
            var ga = document.createElement('script');
            ga.type = 'text/javascript';
            ga.async = true;
            ga.src = ('https:' == document.location.protocol ? 'https://' : '//') + 'stats.g.doubleclick.net/dc.js';
            var s = document.getElementsByTagName('script')[0];
            s.parentNode.insertBefore(ga, s);
        })();
        console.log(1);
    },
    createFallback: function () {
        var server = selectProperServer(), node = serversMap[server], locale = globalLang;
        var URL = "https://" + document.location.host + "/play/" + document.location.hash;

        if (cluster === 'us') {
            URL = '/play/?config-template=https://c{server}.us.tankionline.com/config.xml&resources=https://s.us.tankionline.com&server=1' + document.location.hash;
        }

        // if(os === 'Linux' && isChrome && version >= 76) {
        //     URL = "https://" + document.location.host + "/PLAY/";
        // }
        // var URL = "https://" + document.location.host + "/html5/index.html" +
        //     "?resources=https://s.%CLUSTER%.tankionline.com" +
        //     "&config=https://c%NODE%.%CLUSTER%.tankionline.com/config.xml" +
        //     "&locale=%LOCALE%&lang=%LOCALE%";
        if (globalLang == 'br' || globalLang == 'pt') {locale = 'pt_BR'};
        // var singapureURL = URL.replace(/%CLUSTER%/g, 'sg').replace(/%NODE%/g, node).replace(/%LOCALE%/g, 'en');
        // URL = URL.replace(/%CLUSTER%/g, cluster).replace(/%NODE%/g, node).replace(/%LOCALE%/g, locale);

        //Если редирект с флеша на Html с параметрами
        var urlFromFlash = window.location.search.charAt(0) === "?" ? window.location.search.substr(1) : window.location.search;
        // URL += "&" + urlFromFlash;

        var self = this, hidden, visibilityChange;

        // Если линукс с хромом version > 73, редирект HTML5
        var isChrome = /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
        var userAgent = window.navigator.userAgent, platform = window.navigator.platform,
            macosPlatforms = ['Macintosh', 'MacIntel', 'MacPPC', 'Mac68K'],
            windowsPlatforms = ['Win32', 'Win64', 'Windows', 'WinCE'],
            iosPlatforms = ['iPhone', 'iPad', 'iPod'], os = null;
        if (macosPlatforms.indexOf(platform) !== -1) {
            os = 'Mac OS';
        } else if (iosPlatforms.indexOf(platform) !== -1) {
            os = 'iOS';
        } else if (windowsPlatforms.indexOf(platform) !== -1) {
            os = 'Windows';
        } else if (/Android/.test(userAgent)) {
            os = 'Android';
        } else if (!os && /Linux/.test(platform)) {
            os = 'Linux';
        }

        var raw = navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./);
        var version = raw ? parseInt(raw[2], 10) : false;

        if(os === 'Linux' && isChrome && version >= 76 && isChrome76_OrLarge() && isAvailableOS()) {
            if (cluster !== 'us') {
                window.location.href =  '/play/' + document.location.hash;
            } else {
                if (cluster === 'us') {
                    window.location.href =  '/play/?config-template=https://c{server}.us.tankionline.com/config.xml&resources=https://s.us.tankionline.com&server=1' + document.location.hash;
                }
            }
        }

        if (typeof document.hidden !== "undefined") {
            hidden = "hidden";
            visibilityChange = "visibilitychange";
        } else if (typeof document.msHidden !== "undefined") {
            hidden = "msHidden";
            visibilityChange = "msvisibilitychange";
        } else if (typeof document.webkitHidden !== "undefined") {
            hidden = "webkitHidden";
            visibilityChange = "webkitvisibilitychange";
        }

        // if(Cookie.read('TNK_RedirectHTML')) {
        //     window.location.replace(URL);
        // }

        if(!document.hidden){
            if(!navigator.userAgent.match(/Edge/) && cluster !== 'us') {
                self.timer = setTimeout(function () {
                    var isNewUser = Cookie.read("TNK_NEW_USER");
                    if(isNewUser == 1 && window.innerWidth > 1366 && isChrome76_OrLarge() && isAvailableOS()){
                        window.location.replace(URL);
                    }
                }, 30000);
            }
        }

        window.onafterprint = function() {
            if(!navigator.userAgent.match(/Edge/) && cluster !== 'us') {
                self.timer = setTimeout(function () {
                    var isNewUser = Cookie.read("TNK_NEW_USER");
                    if(isNewUser == 1 && window.innerWidth > 1366 && isChrome76_OrLarge() && isAvailableOS()){
                        window.location.replace(URL);
                    }
                }, 30000);
            }
        }

        if(cluster == 'us') { checkFB(); }

        document.addEventListener(visibilityChange, function(e) {
            if(document[hidden]){
                once = false;
                if(self.timer){
                    checkFB();
                    clearTimeout(self.timer);
                }
            } else {
                if(!navigator.userAgent.match(/Edge/) && cluster !== 'us' && once) {
                    self.timer = setTimeout(function () {
                        var isNewUser = Cookie.read("TNK_NEW_USER");
                        if(isNewUser == 1 && window.innerWidth > 1366 && isChrome76_OrLarge() && isAvailableOS()){
                            window.location.replace(URL);
                        }
                    }, 30000);
                }
            }
        }, false);

        self.$fallback = $('<div/>').attr({'id': 'tonoflash'}).html('<img id="logo_start" src="/images/start/logo.png">');
        if(
            (!!window.opr && !!opr.addons) || !!window.opera || navigator.userAgent.indexOf(' OPR/') >= 0
            || typeof InstallTrigger !== 'undefined'
        ) {
            // console.log("fire opera");
        } else {
            if(self.lang == 'tr') self.lang = 'en';
            self.$fallback.hide().append('' +
                '<div>' +
                '<img id="logo_start_area" src="/images/start/area_'+self.lang+'.png">' +
                '<img class="logo_start_btn btn1" src="/images/start/button_'+self.lang+'.png">' +
                '<img class="logo_start_btn btn2" src="/images/start/button_over_'+self.lang+'.png">' +
                '</div>');
        }

        var isExistArrow = false;
        self.$fallback[0].onclick = function() {
            self.setGa();
            var side = self.browsers();
            var classChromenV76 = isChrome76_OrLarge() ? 'arrow_left_chromeV76' : '';
            if(side !== "center" && !isExistArrow) {
                var correctLang = (self.lang === "es" || self.lang === "pt") ? "pt-es" : self.lang;
                self.$fallback.append('<img class="arrow_' + side + ' ' + classChromenV76 + '" src="/images/start/arrow_'+side+"_"+correctLang+'.png">');
                isExistArrow = true;
            }
            window.location.replace('//www.adobe.com/go/getflashplayer')
        };

        $('body').append(self.$fallback);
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
        if(self.timer) {
            checkFB();
            clearTimeout(self.timer);
        }
        self.$fallback.remove();
        self.$fallback = false;
    },
    runFallback: function () {
        var self = this;
        setTimeout(function () {
            if (self.$fallback) {
                if(
                    (!!window.opr && !!opr.addons) || !!window.opera || navigator.userAgent.indexOf(' OPR/') >= 0
                    || typeof InstallTrigger !== 'undefined'
                ) {
                    self.$fallback.show().css({'z-index': 0});
                    self.$SWF.css({'z-index': 1000});
                } else {
                    self.$fallback.show().css({'z-index': 1010});
                    self.$SWF.css({'z-index': 1000});
                }
            }
        }, 250);
    },
    browsers: function () {
        var isIE = /*@cc_on!@*/false || !!document.documentMode;
        // Edge 20+
        var isEdge = !isIE && !!window.StyleMedia;
        // Chrome 1+
        var isChrome = !!window.chrome && !!window.chrome.webstore;
        // Safari 3.0+ "[object HTMLElementConstructor]"
        var isSafari = /constructor/i.test(window.HTMLElement) || (function (p) { return p.toString() === "[object SafariRemoteNotification]"; })(!window['safari'] || (typeof safari !== 'undefined' && safari.pushNotification));
        if(isEdge) return "right";//edge
        if(isSafari) return "center";//safari
        return "left";//chrome
    }
};

function checkFB() {
    window.fbAsyncInit = function () {
        FB.init({
            appId: '558265767576435',
            cookie: true,
            xfbml: true,
            version: 'v2.10'
        });
    };

    (function (d, s, id) {
        var js, fjs = d.getElementsByTagName(s)[0];
        if (d.getElementById(id)) {
            return;
        }
        js = d.createElement(s);
        js.id = id;
        js.src = "https://connect.facebook.net/en_US/sdk.js";
        fjs.parentNode.insertBefore(js, fjs);
    }(document, 'script', 'facebook-jssdk'));

    function loginViaFacebook() {
        FB.login(function (response) {
            if (response.status === 'connected') {
                authorizeLoginParams('facebook', {"access_token": response.authResponse.accessToken});
            }
        }, {scope: 'public_profile'});
    }

    window.loginViaExternal = function (provider) {
        if (provider === 'facebook') {
            loginViaFacebook();
        }
    }

    function authorizeLoginParams(provider, params) {
        document.getElementById('TANKI').authorizeLoginParams(provider, params);
    }
}

function isChrome76_OrLarge() {
    var nVer = navigator.appVersion;
    var nAgt = navigator.userAgent;
    var browserName = navigator.appName;
    var fullVersion = '' + parseFloat(navigator.appVersion);
    var majorVersion = parseInt(navigator.appVersion, 10);
    var nameOffset, verOffset, ix;
    // In Opera, the true version is after "Opera" or after "Version"
    if ((verOffset = nAgt.indexOf("Opera")) !== -1) {
        browserName = "Opera";
        fullVersion = nAgt.substring(verOffset + 6);
        if ((verOffset = nAgt.indexOf("Version")) !== -1)
            fullVersion = nAgt.substring(verOffset + 8);
    }
    // In MSIE, the true version is after "MSIE" in userAgent
    else if ((verOffset = nAgt.indexOf("MSIE")) !== -1) {
        browserName = "Microsoft Internet Explorer";
        fullVersion = nAgt.substring(verOffset + 5);
    }
    // In Chrome, the true version is after "Chrome"
    else if ((verOffset = nAgt.indexOf("Chrome")) !== -1) {
        browserName = "Chrome";
        fullVersion = nAgt.substring(verOffset + 7);
    }
    // In Safari, the true version is after "Safari" or after "Version"
    else if ((verOffset = nAgt.indexOf("Safari")) !== -1) {
        browserName = "Safari";
        fullVersion = nAgt.substring(verOffset + 7);
        if ((verOffset = nAgt.indexOf("Version")) !== -1)
            fullVersion = nAgt.substring(verOffset + 8);
    }
    // In Firefox, the true version is after "Firefox"
    else if ((verOffset = nAgt.indexOf("Firefox")) !== -1) {
        browserName = "Firefox";
        fullVersion = nAgt.substring(verOffset + 8);
    }
    // In most other browsers, "name/version" is at the end of userAgent
    else if ((nameOffset = nAgt.lastIndexOf(' ') + 1) <
        (verOffset = nAgt.lastIndexOf('/'))) {
        browserName = nAgt.substring(nameOffset, verOffset);
        fullVersion = nAgt.substring(verOffset + 1);
        if (browserName.toLowerCase() === browserName.toUpperCase()) {
            browserName = navigator.appName;
        }
    }
    // trim the fullVersion string at semicolon/space if present
    if ((ix = fullVersion.indexOf(";")) !== -1)
        fullVersion = fullVersion.substring(0, ix);
    if ((ix = fullVersion.indexOf(" ")) !== -1)
        fullVersion = fullVersion.substring(0, ix);
    majorVersion = parseInt('' + fullVersion, 10);
    if (isNaN(majorVersion)) {
        fullVersion = '' + parseFloat(navigator.appVersion);
        majorVersion = parseInt(navigator.appVersion, 10);
    }

    var result = {
        'name': browserName,
        'majorVersion': majorVersion
    };
    console.log('Browser: ' + result + ', return: ' + result.name === 'Chrome' && result.majorVersion >= 76);
    return result.name === 'Chrome' && result.majorVersion >= 76;
}

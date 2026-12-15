navigator.sayswho = (function () {
  var N = navigator.appName, ua = navigator.userAgent, tem;
  var M = ua.match(/(opera|chrome|safari|firefox|msie)\/?\s*(\.?\d+(\.\d+)*)/i);
  if (M && (tem = ua.match(/version\/([\.\d]+)/i)) != null)
    M[2] = tem[1];
  M = M ? [M[1], M[2]] : [N, navigator.appVersion, '-?'];

  return M;
})();

function getNavigator() {
  return navigator.sayswho;
}
Cookie = {
  isSupported: function () {
    return !!navigator.cookieEnabled;
  },
  exists: function (name) {
    return document.cookie.indexOf(name + "=") + 1;
  },
  write: function (name, value, expires, path, domain, secure) {
    expires instanceof Date ? expires = expires.toGMTString()
            : typeof (expires) == 'number' && (expires = (new Date(+(new Date) + expires * 1e3)).toGMTString());
    var r = [name + "=" + escape(value)], s, i;
    for (i in s = {
    expires: expires,
            path: path,
            domain: domain
    })
      s[i] && r.push(i + "=" + s[i]);
    return secure && r.push("secure"), document.cookie = r.join(";"), true;
  },
  read: function (name) {
    var c = document.cookie, s = this.exists(name), e;
    return s ? unescape(c.substring(s += name.length, (c.indexOf(";", s) + 1 || c.length + 1) - 1)) : "";
  },
  remove: function (name, path, domain) {
    return this.exists(name) && this.write(name, "", new Date(0), path, domain);
  }
};
var TNK_visit = 1;
var TNK_exp = 60 * 60 * 24 * 365;
Cookie.write('TNK_visit', TNK_visit, TNK_exp, '/', '.tankionline.com');

function getLang() {
  if (global_lang) {
    return global_lang;
  }
  var lang = (navigator.language || navigator.systemLanguage || navigator.userLanguage).substr(0, 2).toLowerCase();
  if (lang == 'de' || lang == 'ru' || lang == 'zh') {
    return lang;
  }
  return 'en';
}
var GALoaded = false;
var YMLoaded = false;
function checkGALoaded() {
  if (window._gat && window._gat._getTracker) {
    GALoaded = true;
  }
  return GALoaded;
}
function GATrackPageView(page) {
  if (!GALoaded) {
    checkGALoaded();
  }
  if (GALoaded) {
    if (page == undefined) {
      page = '';
    }
    try {
      _gaq.push(['_trackPageview', page]);
    } catch (e) {
    }
  }
  return GALoaded;
}
function GATrackEvent(category, action, label) {
  if (!GALoaded) {
    checkGALoaded();
  }
  if (GALoaded) {
    category = category == undefined ? '' : category;
    action = action == undefined ? '' : action;
    label = label == undefined ? '' : label;
    try {
      _gaq.push(['_trackEvent', category, action, label]);
    } catch (e) {
    }
  }
  return GALoaded;
}
function checkYMLoaded() {
  if (window.yaCounter10288858 && window.yaCounter10288858.reachGoal) {
    YMLoaded = true;
  }
  return YMLoaded;
}
function YMReachGoal(goal) {
  yaCounter10288858.reachGoal(goal);
}
function nodesToHosts() {
  var re = /^.*\.([^\.]+)$/;
  for (var node in stat.nodes) {
    var nodeHost = node.match(re);
    if (nodeHost) {
      stat.nodes[nodeHost[1]] = stat.nodes[node];
    }
  }
}
function getUpdate() {
  $.getJSON("/s/status.js?rnd=" + Math.random(), function (data) {
    stat = data;
    nodesToHosts();
    update();
  })
}
function update() {
  nodesToHosts();
  $("#c-total").html('<span>' + format(stat.total) + '</span>');
  var online = 0;
  for (var i in nodeNames) {
    var st = stat.nodes[nodeNames[i].name];
    if (st) {
      online += st.online;
    }
  }
  $("#c-now").html('<span>' + format(online) + '</span>');
}
function format(s) {
  s = new String(s);
  s = s.replace(/(?=([0-9]{3})+$)/g, " ");
  return s;
}
function SSSliderUnbind() {
  jQuery('#prev').unbind('click');
  jQuery('#next').unbind('click');
}
function SSSliderBind() {
  jQuery('#prev').unbind('click').click(function () {
    SSSlider('prev');
  });
  jQuery('#next').unbind('click').click(function () {
    SSSlider('next');
  });
}
var weMove = 'dummy';
function SSSlider(mode) {
  SSSliderUnbind();
  var $screens = jQuery('#screens');
  var $nextBtn = jQuery('#next');
  var $prevBtn = jQuery('#prev');
  var sMax = sTotal - sOnPage;
  var sMin = 0;
  var aMode = '';
  var tStep = sStepPX;
  var sAnimate = {};
  var sPosition = 'dummy';
  var nextWill = 'dummy';
  $nextBtn.show();
  $prevBtn.show();
  /* it can be easier, but i'm too tired and this code works */
  switch (mode) {
    case 'prev':
      if (sCurrent > sMin) {
        sCurrent--;
      }
      if (sCurrent <= sMin) {
        sPosition = 'first';
        $screens.css('marginRight', '5px').css('marginLeft', '0px');
        $prevBtn.hide();
      }
      if (sCurrent - 1 <= sMin) {
        nextWill = 'first';
      }
      aMode = '+';
      break;
    case 'next':
      if (sCurrent < sMax) {
        sCurrent++;
      }
      if (sCurrent >= sMax) {
        sPosition = 'last';
        $screens.css('marginRight', '0px').css('marginLeft', '5px');
        $nextBtn.hide();
      }
      if (sCurrent + 1 >= sMax) {
        nextWill = 'last';
      }
      aMode = '-';
      break;
  }
  var currentOffset = jQuery('#screens').css('left').replace('px', '') * 1;
  var futureOffset = eval(currentOffset + aMode + tStep);
  /* hardcode fixing goddamn next/prev preview slides*/
  if ('dummy' == sPosition) {
    if ('prev' == mode && 'left' != weMove) {
      if ('dummy' != weMove) {
        tStep += 30;
      }
      weMove = 'left';
    }
    if ('next' == mode && 'right' != weMove) {
      if ('dummy' != weMove) {
        tStep += 30;
      }
      weMove = 'right';
    }
  } else {
    weMove = 'dummy';
  }
  /* god plz kill me, hardcode fix for fockin five-px offset */
  if ('right' == weMove) {
    $screens.css('marginRight', '5px').css('marginLeft', '0px');
  }
  if ('left' == weMove) {
    $screens.css('marginRight', '0px').css('marginLeft', '5px');
  }
  if ('first' == sPosition && 0 == (futureOffset % 30)) {
    tStep -= Math.abs(futureOffset);
  }
  if ('last' == sPosition && 0 == ((Math.abs(futureOffset) % tStep) % 30)) {
    tStep -= 30;
  }
  sAnimate = {
    left: aMode + '=' + tStep
  };

  $screens.animate(sAnimate, sSpeed, function () {
    SSSliderBind();
  });
  return false;
}
function placeCont() {
  var $logo = jQuery('#logo');
  var $total = jQuery('#total-cnt');
  var w = {};
  var ch = 760;
  w.dh = jQuery(window).height();
  if (w.dh >= ch) {
    w.hh = ((w.dh - ch) / 2).toFixed() * 1;
    w.hh4 = (w.hh / 4).toFixed() * 1;
    if (w.hh4 < 0) {
      w.hh4 = 0;
    }
    if (w.hh4 > 60) {
      w.hh4 = 60;
    }
    $logo.css({
      'margin-top': "20px",
      'margin-bottom': w.hh4 + "px"
    });
    $total.css({
      'margin-top': w.hh4 + "px",
      'margin-bottom': w.hh4 + "px"
    });
  } else {
    $logo.css({
      'margin-top': "10px",
      'margin-bottom': "0px"
    });
    $total.css({
      'margin': '0 auto'
    });
  }
}
var ie6 = false;
function initAll() {

  jQuery('#TutorialLoader').after('<div id="content">\
      <div id="logo">\
      </div>\
      <div id="sWrapper">\
        <div class="ytb">\
          <span class="screen">\
            <a href="//www.youtube.com/embed/' + vidID + '?rel=0&wmode=transparent&autoplay=1" class="youtube"><img src="./i2/images/video.png" alt="" /></a>\
          </span>\
        </div>\
        <div id="scont">\
          <a id="prev">««</a>\
          <a id="next">»»</a>\
          <div id="screens" style="width:3150px; margin-right: 5px;">\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/1.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/1.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/2.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/2.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/3.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/3.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/4.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/4.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/5.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/5.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/6.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/6.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/7.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/7.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/8.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/8.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/9.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/9.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/10.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/10.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/11.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/11.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/12.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/12.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/13.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/13.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/14.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/14.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/15.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/15.jpg" alt="" /></a>\
            </span>\
            <span class="screen">\
              <a href="./i2/images/screenshots_new/big/16.jpg" rel="gal"><img src="./i2/images/screenshots_new/small/16.jpg" alt="" /></a>\
            </span>\
          </div>\
        </div>\
      </div>\
      <div id="total-cnt">\
        <div id="total">\
<span>' + noFlashText + '\
       </span>\
        </div>\
      </div>\
    </div>');
  jQuery('#TutorialLoader').remove();

  placeCont();
  jQuery(window).resize(function () {
    placeCont();
  });
  if (jQuery.browser.msie && jQuery.browser.version == "6.0") {
    ie6 = true;
  } else {
    jQuery('.screen a').hover(function () {
      jQuery(this).children('img').css({
        opacity: 1.0
      });
    }, function () {
      jQuery(this).children('img').css({
        opacity: 0.7
      });
    });

  }
  SSSliderBind();
  jQuery("a[rel='gal']").colorbox({
    rel: 'gal1',
    opacity: 0.75,
    scalePhotos: false,
    initialWidth: "400px",
    initialHeight: "300px",
    current: false,
    slideshow: false,
    slideshowAuto: false,
    overlayClose: true,
    loop: false,
    transition: 'none'
  });
  jQuery(".youtube").colorbox({
    iframe: true,
    innerWidth: 853,
    innerHeight: 510,
    rel: 'gal2',
    opacity: 0.75,
    scalePhotos: false,
    initialWidth: "400px",
    initialHeight: "300px",
    current: false,
    slideshow: false,
    slideshowAuto: false,
    overlayClose: true,
    loop: false,
    transition: 'none'
  });
}

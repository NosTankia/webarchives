var stat = {
  "total":0,
  "nodes":{
    "c1.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c2.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c3.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c4.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c5.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c6.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c7.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c8.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c9.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c10.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c11.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c12.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c13.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c14.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c15.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c16.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c17.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c18.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c19.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c20.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c21.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c22.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c23.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c24.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    },
    "c25.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    }/*,
    "c26.tankionline.com":{
      "load":"50",
      "online":0,
      "inbattles":0
    }*/
  }
};
var nodeNames = {
  1: {
    name : "c1.tankionline.com",
    maxUsers : 1300
  },
  2: {
    name : "c2.tankionline.com",
    maxUsers : 1700
  },
  3: {
    name : "c3.tankionline.com",
    maxUsers : 1700
  },
  4: {
    name : "c4.tankionline.com",
    maxUsers : 1700
  },
  5: {
    name : "c5.tankionline.com",
    maxUsers : 1400
  },
  6: {
    name : "c6.tankionline.com",
    maxUsers : 1700
  },
  7: {
    name : "c7.tankionline.com",
    maxUsers : 1700
  },
  8: {
    name : "c8.tankionline.com",
    maxUsers : 1800
  },
  9: {
    name : "c9.tankionline.com",
    maxUsers : 1800
  },
  10: {
    name : "c10.tankionline.com",
    maxUsers : 1800
  },
  11: {
    name : "c11.tankionline.com",
    maxUsers : 1800
  },
  12: {
    name : "c12.tankionline.com",
    maxUsers : 1800
  },
  13: {
    name : "c13.tankionline.com",
    maxUsers : 1800
  },
  14: {
    name : "c14.tankionline.com",
    maxUsers : 1800
  },
  15: {
    name : "c15.tankionline.com",
    maxUsers : 1700
  },
  16: {
    name : "c16.tankionline.com",
    maxUsers : 1400
  },
  17: {
    name : "c17.tankionline.com",
    maxUsers : 1400
  },
  18: {
    name : "c18.tankionline.com",
    maxUsers : 1400
  },
  19: {
    name : "c19.tankionline.com",
    maxUsers : 1800
  },
  20: {
    name : "c20.tankionline.com",
    maxUsers : 1800
  },
  21: {
    name : "c21.tankionline.com",
    maxUsers : 1800
  },
  22: {
    name : "c22.tankionline.com",
    maxUsers : 1800
  },
  23: {
    name : "c23.tankionline.com",
    maxUsers : 1800
  },
  24: {
    name : "c24.tankionline.com",
    maxUsers : 1800
  },
  25: {
    name : "c25.tankionline.com",
    maxUsers : 1800
  }/*,
  26: {
    name : "c26.tankionline.com",
    maxUsers : 2500
  }*/
};

function getUpdate(){
  $.getJSON("/s/status.js?rnd=" + Math.random() , function(data){
    stat = data;
    update();
  })
}
function update(){
  $("#c-total").html('<span>'+format(stat.total)+'</span>');
  var online = 0;
  for (var i in nodeNames) {
    var st = stat.nodes[nodeNames[i].name];
    if (st) {
      online += st.online;
    }
  }
  $("#c-now").html('<span>'+format(online)+'</span>');
}
function format(s) {
  s = new String(s);
  s = s.replace(/(?=([0-9]{3})+$)/g, " ");
  return s;
}

$(document).ready(function(){
  getUpdate();
  setInterval('getUpdate()', 2500);
});
function checkURL(){
  var host = document.location.host;
  var harr = host.split('.');
  if (harr.length == 2 || (harr.length == 3 && harr[0] == 'www')) {
    viral = true;
  }
}
/*
function checkURL(){
  return false;
  var $butt = jQuery('#btn');
  var host = document.location.host;
  var harr = host.split('.');
  //var lid = document.location.pathname.split('/').pop().split('.')[0].replace('index','');
  if (harr.length == 2 || (harr.length == 3 && harr[0] == 'www')) {
    $butt.attr('href', 'http://v' + lid + 'split.tankionline.com/lucky.html');
  }
}
*/
Cookie = {
  isSupported: function(){
    return !!navigator.cookieEnabled;
  },
  exists: function(name){
    return document.cookie.indexOf(name + "=") + 1;
  },
  write: function(name, value, expires, path, domain, secure) {
    expires instanceof Date ? expires = expires.toGMTString()
    : typeof(expires) == 'number' && (expires = (new Date(+(new Date) + expires * 1e3)).toGMTString());
    var r = [name + "=" + escape(value)], s, i;
    for(i in s = {
      expires: expires,
      path: path,
      domain: domain
    })
      s[i] && r.push(i + "=" + s[i]);
    return secure && r.push("secure"), document.cookie = r.join(";"), true;
  },
  read: function(name){
    var c = document.cookie, s = this.exists(name), e;
    return s ? unescape(c.substring(s += name.length, (c.indexOf(";", s) + 1 || c.length + 1) - 1)) : "";
  },
  remove: function(name, path, domain){
    return this.exists(name) && this.write(name, "", new Date(0), path, domain);
  }
};
var TNK_visit = 1;
var TNKD = new Date();
var TNK_exp = 60*60*24*365;
var TNK_visit_date = TNKD.getFullYear() + '-' + ('0' + TNKD.getMonth()).slice(-2) + '-' + ('0' + TNKD.getDate()).slice(-2);
if (Cookie.exists('TNK_visit') && Cookie.exists('TNK_visit_date')) {
  if (TNK_visit_date != Cookie.read('TNK_visit_date')) {
    TNK_visit += Cookie.read('TNK_visit');
  }
}
Cookie.write('TNK_visit', TNK_visit, TNK_exp, '/', '.tankionline.com');
Cookie.write('TNK_visit_date', TNK_visit_date, TNK_exp, '/', '.tankionline.com');

jQuery(document).ready(function(){
  checkURL();
  if (jQuery.browser.msie) {
    jQuery('#total-cnt').css({
      opacity: 0.7
    })
  }
});

function SSSliderUnbind(){
  jQuery('#prev').unbind('click');
  jQuery('#next').unbind('click');
}
function SSSliderBind(){
  jQuery('#prev').unbind('click').click(function(){
    SSSlider('prev');
  });
  jQuery('#next').unbind('click').click(function(){
    SSSlider('next');
  });
}
var weMove  = 'dummy';
function SSSlider(mode){
  SSSliderUnbind();
  var $screens = jQuery('#screens');
  var $nextBtn = jQuery('#next');
  var $prevBtn = jQuery('#prev');
  var sMax  = sTotal - sOnPage;
  var sMin  = 0;
  var aMode = '';
  var tStep = sStepPX;
  var sAnimate  = {};
  var sPosition = 'dummy';
  var nextWill  = 'dummy';
  $nextBtn.show();
  $prevBtn.show();
  /* it can be easier, but i'm too tired and this code works */
  switch (mode) {
    case 'prev':
      if (sCurrent > sMin){
        sCurrent--;
      }
      if (sCurrent <= sMin){
        sPosition = 'first';
        $screens.css('marginRight', '5px').css('marginLeft', '0px');
        $prevBtn.hide();
      }
      if (sCurrent - 1 <= sMin){
        nextWill = 'first';
      }
      aMode = '+';
      break;
    case 'next':
      if (sCurrent < sMax){
        sCurrent++;
      }
      if (sCurrent >= sMax){
        sPosition = 'last';
        $screens.css('marginRight', '0px').css('marginLeft', '5px');
        $nextBtn.hide();
      }
      if (sCurrent + 1 >= sMax){
        nextWill = 'last';
      }
      aMode = '-';
      break;
  }
  var currentOffset = jQuery('#screens').css('left').replace('px', '')*1;
  var futureOffset  = eval(currentOffset + aMode + tStep);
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
  if ('right' == weMove ) {
    $screens.css('marginRight', '5px').css('marginLeft', '0px');
  }
  if ('left' == weMove ) {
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

  $screens.animate(sAnimate, sSpeed,  function() {
    SSSliderBind();
  });
  return false;
}
function placeCont(){
  var $sWrapper = jQuery('#sWrapper');
  var $btn = jQuery('#btn-cnt');
  var $logo = jQuery('#logo');
  var $total = jQuery('#total-cnt');
  var w = {};
  w.dh = jQuery(window).height();
  if (w.dh >= 630) {
    w.hh = ((w.dh - 630)/2).toFixed()*1;
    w.hh2 = (w.hh/2).toFixed()*1;
    if (w.hh2 < 15) {
      w.hh2 = 15;
    }
    if (w.dh <= 725) {
      $logo.css({
        'margin-top': "-25px"
      });
    } else {
      $logo.css({
        'margin-top': "0px"
      });
    }
    $btn.css({
      'margin-top': w.hh2 + "px"
    });
    $total.css({
      'margin-bottom': w.hh2 + "px"
    });
    $sWrapper.css({
      'margin-bottom': (w.hh2 * 1.5) + "px"
    });
  /* $btn.css({
      'margin-bottom': w.hh2 + "px"
    });*/
  } else {
    $btn.css({
      'margin-top': '20px'
    });
    $total.css({
      'margin-bottom': '20px'
    });
    $sWrapper.css({
      'margin-bottom': "0px"
    });
  /*
    $btn.css({
      'margin-bottom': "20px"
    });
    */
  }
}
jQuery(document).ready(function(){
  placeCont();
  jQuery(window).resize(function(){
    placeCont();
  });
  btnAnimate();
  jQuery('#btn').hover(function(){
    jQuery('#btn-a').stop(true).animate({
      opacity: 1.0
    }, 200);
  }, function(){
    jQuery('#btn-a').animate({
      opacity: 0.0
    }, 200, function(){
      btnAnimate();
    });
  });

  jQuery('.screen a').hover(function(){
    jQuery(this).children('img').css({
      opacity: 1.0
    });
  }, function(){
    jQuery(this).children('img').css({
      opacity: 0.7
    });
  });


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
    iframe:true,
    innerWidth:853,
    innerHeight:510,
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
/* jQuery(document).bind('cbox_next', function(){
    SSSlider('next');
  });
  jQuery(document).bind('cbox_prev', function(){
    SSSlider('prev');
  });*/
});
function btnAnimate() {
  jQuery('#btn-a').animate(
  {
    opacity: 1.0
  },
  700,
  function(){
    jQuery('#btn-a').animate(
    {
      opacity: 0.0
    },
    700,
    function(){
      btnAnimate();
    });
  });
}

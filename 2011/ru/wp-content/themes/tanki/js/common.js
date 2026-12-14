jQuery(document).ready(function(){
  jQuery('.iconlink').hover(function(){
    jQuery(this).parent().addClass('hover');
  },
  function(){
    jQuery(this).parent().removeClass('hover');
  });

  var cbs = jQuery('#cBannerHolder DIV');
  if (cbs.length) {
    jQuery(cbs[0]).addClass('active');
    if (cbs.length>1) {
      setInterval("slideSwitch()", 5000);
    }
  }/*
  placeFooter();
  jQuery('body').resize(function(){
    placeFooter();
  });*/
});

function slideSwitch() {
  var $active = jQuery('#cBannerHolder DIV.active');
  if ($active.length == 0) {
    $active = jQuery('#cBannerHolder DIV:last');
  }
  var $next =  $active.next().length ? $active.next() : jQuery('#cBannerHolder DIV:first');

  // var $sibs  = $active.siblings();
  // var rndNum = Math.floor(Math.random() * $sibs.length );
  // var $next  = jQuery($sibs[rndNum]);

  $active.addClass('last-active');
  $next.css({
    opacity: 0.0
  }).addClass('active').animate({
    opacity: 1.0
  }, 1000, function() {
    $active.removeClass('active last-active').css({
      opacity: 0.0
    });
  });
}
function polls_slide(){
  /*
  jQuery('.pollQuestion').unbind('click').click(function(){
    var wasActive = jQuery(this).hasClass('active');
    jQuery('.pollQuestion').removeClass('active').parent().children('.wp-polls-ans').hide();
    if (!wasActive) {
      jQuery(this).addClass('active').parent().children('.wp-polls-ans').show();
    }
  });
  */
  jQuery('.pollQuestion').unbind('click').click(function(){
    var currentObj = jQuery(this);
    var slideSpeed = 150;
    var wasActive  = currentObj.hasClass('active');
    jQuery('.pollQuestion').each(function(){
      var iterationObj = jQuery(this);
      if (currentObj.parent().attr('id') == iterationObj.parent().attr('id')) {
        if (wasActive) {
          iterationObj.removeClass('active').parent().children('.wp-polls-ans').slideUp(slideSpeed);
        } else {
          iterationObj.addClass('active').parent().children('.wp-polls-ans').slideDown(slideSpeed);
          reform_ans('#' + iterationObj.parent().attr('id') + '-ans > ul > li > div.pollbar');
        }
      } else {
        iterationObj.removeClass('active').parent().children('.wp-polls-ans').slideUp(slideSpeed);
      }
    });
  });
}
jQuery.fn.extend({
  disableSelection : function() {
    this.each(function() {
      this.onselectstart = function() {
        return false;
      };
      this.unselectable = "on";
      jQuery(this).css('-moz-user-select', 'none');
    });
  },
  enableSelection : function() {
    this.each(function() {
      this.onselectstart = function() {};
      this.unselectable = "off";
      jQuery(this).css('-moz-user-select', 'auto');
    });
  }
});
function reform_ans(sel) {
  var selector = (sel == undefined) ? 'div.wp-polls-ans > ul > li > div.pollbar' : sel ;
  var ans = jQuery(selector);
  var maxW = 0;
  var maxC = {};
  var maxP = 0;
  var plls = {};
  for (var  i = 0; i < ans.length; i++) {
    var c = jQuery(ans[i]);
    var perc = c.attr('rel')*1;
    if (isNaN(perc)) { // ie
      perc = c.attr('style').replace('width: ','').replace('%;', '')*1;
      if (isNaN(perc)) { // IE
        perc = c.attr('style').replace('width: ','').replace('%', '').replace('behavior: none; ', '')*1;
      }
    }
    plls[i] = {};
    plls[i].object = ans[i];
    plls[i].percentage = perc;
    if (c.width() >= maxW) {
      maxW = c.width();
      maxC = c;
      maxP = plls[i].percentage;
    }
  }
  if (maxP == 0) {
    maxP = 100;
  }
  if (maxW>0){
    var newW = maxC.parent('LI').width() - maxC.parent('LI').children('DIV.paPV').width() - 10;
    var coef = 100 / maxP;
    maxC.width(newW);
    for (var j = 0; j < i; j++) {
      var o = jQuery(plls[j].object);
      var w = Math.round((newW * plls[j].percentage * coef) / 100);
      if (w > 0 && w < 5) {
        w = 5;
      }
      if (w%5) {
        if (w%5>2) {
          o.width(Math.ceil(w/5) * 5);
        } else {
          o.width(Math.floor(w/5) * 5);
        }
      } else {
        o.width(w);
      }
      if (w == 0) {
        o.hide();
      } else {
        o.show();
      }
    }
  }
}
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

function placeFooter(){
  var mh = jQuery('#content').css('minHeight').replace('px', '')*1;
  var b = jQuery('body').height();
  var f = (jQuery('#footer')[0].offsetTop + jQuery('#footer')[0].offsetHeight);
  alert(f + ' - '+ b);
  if (f < b) {
    var off = b - f;
    jQuery('#content').css('minHeight', (off + mh + 30) + 'px');
  }
}
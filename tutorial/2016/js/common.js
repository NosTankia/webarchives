navigator.sayswho = (function(){
  var N= navigator.appName, ua= navigator.userAgent, tem;
  var M= ua.match(/(opera|chrome|safari|firefox|msie)\/?\s*(\.?\d+(\.\d+)*)/i);
 
 if(M && (tem= ua.match(/version\/([\.\d]+)/i))!= null) M[2]= tem[1];
    M= M? [M[1], M[2]]: [N, navigator.appVersion, '-?'];
    return M;
  })();
if (navigator.userAgent.indexOf('Edge') >= 0 && window.jQuery) {
  $(document.body).bind('mousewheel', function (e) {});
}
          
function getNavigator() {
  return navigator.sayswho;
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

Array.prototype.shuffle = function() {
  var i = this.length, j, temp;
  if (i == 0) {
    return this;
  }
  while (--i) {
    j = Math.floor(Math.random() * (i + 1));
    temp = this[i];
    this[i] = this[j];
    this[j] = temp;
  }
  return this;
}

function selectProperServer() {
  nodesToHosts();
  var minFill = 1;
  var server;
  var minNodes = [];
  var maxNodes = [];
  for (var i in nodeNames) {
    if (stat.nodes[nodeNames[i].name]) {
      var online = parseInt(stat.nodes[nodeNames[i].name].online);
      var fill = online / 2500;
      if (fill < minFill) {
        minNodes.push(i);
      } else {
        maxNodes.push(i);
      }
    }
  }
  if (minNodes.length) {
    server = minNodes.shuffle()[Math.floor(Math.random() * minNodes.length)];
  } else if (maxNodes.length) {
    server = maxNodes.shuffle()[Math.floor(Math.random() * maxNodes.length)];
  }
  return server;
}

function getStat() {
  jQuery.get("/s/status.js?rnd=" + Math.random(), function(data) {
    eval("stat=" + data);
    nodesToHosts();
  });
}

function getPreferGameServerUrl() {
  return '//' + document.location.host + '/lucky.html' + document.location.search;
}

function gameServerExists() {
  if (nodeId && nodeNames) {
    for (var i in nodeNames) {
      if (nodeNames[i].name == nodeId) {
        return true;
      }
    }
  }
  return false;
}

function anotherGameServerExists() {
  var srv = selectProperServer();
  if (srv) {
    return true;
  }
  return false;
}

Cookie = {
  isSupported: function() {
    return !!navigator.cookieEnabled;
  },
  exists: function(name) {
    return document.cookie.indexOf(name + "=") + 1;
  },
  write: function(name, value, expires, path, domain, secure) {
    expires instanceof Date ? expires = expires.toGMTString()
            : typeof(expires) == 'number' && (expires = (new Date(+(new Date) + expires * 1e3)).toGMTString());
    var r = [name + "=" + escape(value)], s, i;
    for (i in s = {
    expires: expires,
            path: path,
            domain: domain
    })
      s[i] && r.push(i + "=" + s[i]);
    return secure && r.push("secure"), document.cookie = r.join(";"), true;
  },
  read: function(name) {
    var c = document.cookie, s = this.exists(name), e;
    return s ? unescape(c.substring(s += name.length, (c.indexOf(";", s) + 1 || c.length + 1) - 1)) : "";
  },
  remove: function(name, path, domain) {
    return this.exists(name) && this.write(name, "", new Date(0), path, domain);
  }
};
var TNK_visit = 1;
var TNK_exp = 60 * 60 * 24 * 365;
Cookie.write('TNK_visit', TNK_visit, TNK_exp, '/', '.3dtank.com');

var _todl = document.location;

var hashChanged = false;

var tnk_dumper = false;

var buffer_hash = '';

var never_changed = true;

function listen(evnt, elem, func) {
  if (elem.addEventListener) // W3C DOM
    elem.addEventListener(evnt, func, false);
  else if (elem.attachEvent) { // IE DOM
    var r = elem.attachEvent("on" + evnt, func);
    return r;
  }

}
function tutorialFix() {
  var si = _todl.hash.indexOf('#tutorial=true');
  var li = _todl.hash.lastIndexOf('lucky.html#tutorial=true');
  if (si != li && si == 0 && li > -1) {
    _todl.hash = _todl.hash.substr(0, li);
  }
}
//listen("load", window, tutorialFix());


function getHash(trunc) {
  var truncate = trunc == undefined ? false : trunc;
  if (truncate) {
    return _todl.hash.substr(1);
  }
  return _todl.hash;
}

function pushHash() {
  document.getElementById('AlternativaLoader').changeHash(getHash(1));
}

var hashChangeHandler = function() {
  pushHash();
  hashChanged = true;
}

function isHashChanged() {
  if (hashChanged) {
    hashChanged = false;
    return true;
  }
  return false;
}

function isMSIE() {
  var ua = window.navigator.userAgent;
  var msie = ua.indexOf("MSIE ");
  if (msie > 0) {
    return parseInt(ua.substring(msie + 5, ua.indexOf(".", msie)));
  } else {
    return -1;
  }
}
/*
 if (isMSIE() < 0) {
 window.addEventListener("hashchange", hashChangeHandler, false);
 } else {
 if (isMSIE() > 7) {
 window.attachEvent( "onhashchange", hashChangeHandler);
 } else {
 if (document.querySelector) {
 window.attachEvent( "onhashchange", hashChangeHandler);
 } else {
 var hashMSIE = getHash();
 function trackHashMSIE() {
 if (hashMSIE != getHash()) {
 pushHash();
 return true;
 }
 return false;
 }
 hashChanged = setInterval('trackHashMSIE()', 50);
 }
 }
 }
 */
function getDomain(full) {
  var prefix = !full ? '' : '//';
  return prefix + _todl.host;
}

var baseDomain = getDomain();

function getBaseDomain() {
  return baseDomain;
}

function reloadPage() {
  _todl.reload();
}

function setBaseDomain(domain) {
  if (domain && domain != '') {
    baseDomain = domain;
  }
}

function setHash(h) {
  SWFAddress.setValue(h);
  if (never_changed) {
    setTimeout('pushHash()', 50);
    never_changed = false;
  }
}

function clearHash() {
  setHash('');
}

function goToMainPage(url) {
  var dest = url == undefined ? '//' + baseDomain + '/' : url;
  _todl.href = dest;
}

function goToLucky(url) {
  var dest = url == undefined ? '//' + baseDomain + '/lucky.html' : url;
  _todl.href = dest;
}

function getBaseURL(full) {
  var prefix = !full ? '' : '//';
  return prefix + _todl.host + _todl.pathname;
}

function getParams(array) {
  var asArray = array == undefined ? false : array;
  var get = _todl.search;
  if (!asArray) {
    return get.substr(1);
  }
  var param = {}, tmp, tmp2;
  if (get != '') {
    tmp = (get.substr(1)).split('&');
    for (var i = 0; i < tmp.length; i++) {
      tmp2 = tmp[i].split('=');
      param[tmp2[0]] = tmp2[1];
    }
  }
  return param;
}

function getHashParams(array) {
  var asArray = array == undefined ? false : array;
  var get = _todl.hash;
  if (!asArray) {
    return get.substr(1);
  }
  var tmp = new Array();
  var tmp2 = new Array();
  var param = new Array();
  if (get != '') {
    tmp = (get.substr(1)).split('&');
    for (var i = 0; i < tmp.length; i++) {
      tmp2 = tmp[i].split('=');
      param[tmp2[0]] = tmp2[1];
    }
  }
  return param;
}

var GALoaded = false;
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
    if (page == '/registered') {
      trackRegistration();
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
    category = category === undefined ? '' : category;
    action = action === undefined ? '' : action;
    label = label === undefined ? '' : label;
    if (category === 'lobby' && action === 'lobbyLoaded<=initTracker') {
      trackEntering();
    }
    try {
      _gaq.push(['_trackEvent', category, action, label]);
    } catch (e) {
    }
  }
  return GALoaded;
}
function trackEntering() {
  var img = new Image();
  img.src = '//ad.iplayer.org:3000/tpixel/reg/TankiOnlineglavnaya_main_page?r=' + escape(document.referrer) + '&s=' + escape(document.URL);
  img.style.position = 'absolute';
  img.style.top = '0';
  img.style.left = '0';
//  document.body.appendChild(img);
  //lobby,lobbyLoaded<=initTracker
}
function trackRegistration() {
  //ya
  yaCounter10288858.reachGoal('registered');
  //google
  GATrackEvent('Entrance', 'registered');
  //i dunno
  var img = new Image();
  img.src = '//ad.iplayer.org:3000/tpixel/reg/TankiOnlineglavnaya_main_page?r=' + escape(document.referrer) + '&s=' + escape(document.URL);
  img.style.position = 'absolute';
  img.style.top = '0';
  img.style.left = '0';
//  document.body.appendChild(img);

}
function newPopup(url) {
  var w = 800;
  var h = 500;
  LeftPosition = (screen.width) ? (screen.width - w) / 2 : 0;
  TopPosition = (screen.height) ? (screen.height - h) / 2 : 0;
  settings = 'height=' + h + ',width=' + w + ',left=' + LeftPosition + ',top=' + TopPosition + ',resizable=yes,scrollbars=yes,toolbar=yes,menubar=no,location=no,directories=no,status=yes';
  popupWindow = window.open(url, 'popUpWindow', settings);
}

/*
if (window.jQuery) {
  var unityObjectUrl = "//webplayer.unity3d.com/download_webplayer-3.x/3.0/uo/UnityObject2.js";
  if (document.location.protocol == 'https:') {
    unityObjectUrl = unityObjectUrl.replace("//", "https://ssl-");
  }
  document.write('<script type="text\/javascript" src="' + unityObjectUrl + '"><\/script>');


  jQuery(function() {
    var u3d = new UnityObject2({
      width: '1',
      height: '1',
      enableGoogleAnalytics: false,
      enableUnityAnalytics: false
    });
    u3d.observeProgress(function(progress) {
      var status = progress.pluginStatus;
      _gaq.push(['_setCustomVar', 1, 'Unity Web Player', status, 2]);
    });
    u3d.initPlugin(jQuery("#uPlayer"), "");
  });
}
*/
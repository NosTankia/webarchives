var firstVisitNodes = {};
var preferedNodes = {};
var nodesLocaleMap = [];
var nodeNames = {};
var currentCluster = 'eu';
var hostArray = document.location.hostname.split('.');
var hostLast = hostArray.pop();
var hostPreLast = hostArray.pop();
var hostPrePreLast = hostArray.pop();
Object.size = function (obj) {
  var size = 0, key;
  for (key in obj) {
    if (obj.hasOwnProperty(key))
      size++;
  }
  return size;
};
if ('tankionline.com' === hostPreLast + '.' + hostLast) {
  currentCluster = 'eu';
}
if ('tankionline.com.br' === hostPrePreLast + '.' + hostPreLast + '.' + hostLast) {
  currentCluster = 'pt';
}
if ('3dtank.com' === hostPreLast + '.' + hostLast) {
  currentCluster = 'zh';
}
var nodesLocaleName = '';
var nodesLocaleIndex = 0;

switch (currentCluster) {
  case 'eu':
    preferedNodes['ru'] = [];
    preferedNodes['en'] = [];
    preferedNodes['de'] = [];
    for (var i = 1; i <= 80; i++) {
      nodeNames[i] = {
        name: "c" + i,
        maxUsers: (i > 6) ? 2900 : 2500
      };
      if (i <= 56) {
        preferedNodes['ru'].push(i);
        nodesLocaleName = "RU";
        nodesLocaleIndex = i;
      }
      if (i > 56 && i <= 76) {
        preferedNodes['en'].push(i);
        nodesLocaleName = "EN";
        nodesLocaleIndex = i - 56;
      }
      if (i > 76 && i <= 80) {
        preferedNodes['de'].push(i);
        nodesLocaleName = "DE";
        nodesLocaleIndex = i - 76;
      }
      nodesLocaleMap[i] = nodesLocaleName + nodesLocaleIndex;
    }
    break;
  case 'pt':
    nodeNames = {
      1: {
        name: "c1",
        maxUsers: 2900
      },
      2: {
        name: "c2",
        maxUsers: 2900
      },
      3: {
        name: "c3",
        maxUsers: 2900
      },
      4: {
        name: "c4",
        maxUsers: 2900
      }
    };
    preferedNodes['pt'] = [];
    firstVisitNodes['pt'] = [4];
    for (var i = 1; i <= Object.size(nodeNames); i++) {
      preferedNodes['pt'].push(i);
      nodesLocaleMap[i] = 'PT' + i;
    }
    break;
  case 'zh':
    nodeNames = {
      1: {
        name: "c1",
        maxUsers: 2900
      },
      2: {
        name: "c2",
        maxUsers: 2900
      },
      3: {
        name: "c3",
        maxUsers: 2900
      },
      4: {
        name: "c4",
        maxUsers: 2900
      }
    };
    preferedNodes['zh'] = [];
    firstVisitNodes['zh'] = [2];
    for (var i = 1; i <= Object.size(nodeNames); i++) {
      preferedNodes['zh'].push(i);
      nodesLocaleMap[i] = 'ZH' + i;
    }
    break;
}
var serversMap = flipArray(nodesLocaleMap);
function flipArray(trans) {
  var key, tmp_ar = {};
  for (key in trans) {
    if (trans.hasOwnProperty(key)) {
      tmp_ar[trans[key]] = key;
    }
  }
  return tmp_ar;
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

Array.prototype.shuffle = function () {
  var i = this.length, j, temp;
  if (i === 0) {
    return this;
  }
  while (--i) {
    j = Math.floor(Math.random() * (i + 1));
    temp = this[i];
    this[i] = this[j];
    this[j] = temp;
  }
  return this;
};
function selectProperServer(first) {
  nodesToHosts();
  var firstVisit = first || false;
  var minFill = 1;
  var server;
  var minNodes = [];
  var maxNodes = [];
  var prefered = preferedNodes['zh'];
  if (prefered.length) {

    if (firstVisit) {
      for (var i = prefered.length; i > 0; i--) {
        var j = prefered[i];
        if (j && stat.nodes[nodeNames[j].name]) {
          var online = parseInt(stat.nodes[nodeNames[j].name].online, 10);
          var fill = online / nodeNames[j].maxUsers;
          if (fill < minFill) {
            return nodesLocaleMap[j];
          }
        }
      }
    }

    for (var i = 0; i <= prefered.length; i++) {
      var j = prefered[i];
      if (j && stat.nodes[nodeNames[j].name]) {
        var online = parseInt(stat.nodes[nodeNames[j].name].online);
        var fill = online / 2250;
        if (fill < minFill) {
          minNodes.push(j);
        } else {
          maxNodes.push(j);
        }

      }
    }
    if (minNodes.length) {
      server = minNodes.shuffle()[Math.floor(Math.random() * minNodes.length)];
      return nodesLocaleMap[server];
    }
  }
  minNodes = [];
  maxNodes = [];
  for (var i in nodeNames) {
    if (stat.nodes[nodeNames[i].name]) {
      var online = parseInt(stat.nodes[nodeNames[i].name].online);
      var fill = online / 2250;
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
  return nodesLocaleMap[server];
}
function parseHash() {
  var param = {}, tmp, tmp2;
  tmp = (document.location.hash.substr(1)).split('&');
  for (var i = 0; i < tmp.length; i++) {
    tmp2 = tmp[i].split('=');
    if (tmp2[0] == '/server') {
      tmp2[0] = 'server';
    }
    param[tmp2[0]] = tmp2[1];
  }
  return param;
}

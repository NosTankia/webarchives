function getPreferGameServerUrl() {
    return '//test.tankionline.com/';
}

var nodeNames = {
    1: {
        name: "e1",
        maxUsers: 2700
    },
    2: {
        name: "e2",
        maxUsers: 2700
    },
    3: {
        name: "e3",
        maxUsers: 2700
    },
    4: {
        name: "e4",
        maxUsers: 2700
    },
    5: {
        name: "e5",
        maxUsers: 2700
    },
    6: {
        name: "e6",
        maxUsers: 2700
    },
    7: {
        name: "e7",
        maxUsers: 2700
    },
    8: {
        name: "e8",
        maxUsers: 2700
    }
};

$(document).ready(function () {
    initServers();
    askBalancers();
    setInterval(function () {
        askBalancers();
    }, 10000);

});
var stat_0 = {"total": 0, "nodes": {}};
var stat_1 = {"total": 0, "nodes": {}};
var stat_2 = {"total": 0, "nodes": {}};
var stat_3 = {"total": 0, "nodes": {}};
var public_test = [];

function askBalancers() {
    $.getJSON("s/status_0.js?rnd=" + Math.random(), function (data) {
        stat_0 = data;
        nodesToHosts(stat_0.nodes);
        updateStat();
    });
    $.getJSON("s/status_1.js?rnd=" + Math.random(), function (data) {
        stat_1 = data;
        nodesToHosts(stat_1.nodes);
        updateStat();
    });
    $.getJSON("s/status_2.js?rnd=" + Math.random(), function (data) {
        stat_2 = data;
        nodesToHosts(stat_2.nodes);
        updateStat();
    });
    $.getJSON("s/status_3.js?rnd=" + Math.random(), function (data) {
        stat_3 = data;
        nodesToHosts(stat_3.nodes);
        updateStat();
    });
    $.getJSON("/save_tests.php");
    $.getJSON("public_test.js?rnd=" + Math.random(), function (data) {
        if (data.length) {
            public_test = data;
            redrawPublic();
        }
    });
}

function drawPublic() {
    var layers = ['left', 'right'];
    for (var l in layers) {
        $('#' + layers[l]).append('<div class="button-holder" id="public_' + layers[l] + '"></div>');
    }
    redrawPublic();
}

function redrawPublic() {
    var layers = ['left', 'right'];
    for (var l in layers) {
        var $layer = $('#public_' + layers[l]);
        $layer.html(' ');
        for (var i = 0; i < public_test.length; i++) {
            var item = public_test[i];
            item.online = item.UserCount;
            $layer.append('<a href="' + item.Url + '" class="button">HTML5 ' + (i+1) + ':&nbsp;<span>' +
                formatUsers(item, (layers[l] == 'left' ? 'ru' : 'en')) + '</span></a>');
        }

    }
}

function updateStat() {
    for (var i in nodeNames) {
        var node = nodeNames[i];
        if (stat_0.nodes[node.name]) {
            stat.nodes[node.name] = stat_0.nodes[node.name];
        }
        if (stat_1.nodes[node.name]) {
            stat.nodes[node.name] = stat_1.nodes[node.name];
        }
        if (stat_2.nodes[node.name]) {
            stat.nodes[node.name] = stat_2.nodes[node.name];
        }
        if (stat_3.nodes[node.name]) {
            stat.nodes[node.name] = stat_3.nodes[node.name];
        }
    }
    update();
}

function nodesToHosts(nodes) {//stat.nodes
    var re = /^.*\.([^\.]+)$/;
    for (var node in nodes) {
        var nodeHost = node.match(re);
        if (nodeHost) {
            nodes[nodeHost[1]] = nodes[node];
        }
    }
}

function initServers() {
    //return false;
    drawPublic();
    var langs = ['ru', 'en'];
    for (var l in langs) {
        var lang = langs[l];
        var tds = new Array();
        $("#holder_" + lang).html('');
        for (var i in nodeNames) {
            var link = 'https://test.tankionline.com/battle-' + lang + '.html#/server=' + serversMapRev[i];
            // var link = 'https://test.tankionline.com/battle-' + lang + '.html';

            var td = $('<a href="' + link + '" class="disabled" id="server-' + lang + i + '">' +
                (lang === 'ru' ? 'Сервер' : 'Server') + ' ' + i + ':&nbsp;<span>' +
                (lang === 'ru' ? 'Выключен' : 'Offilne') + '</span></a>');
            tds.push(td);
        }
        $("#holder_" + lang).append(tds);

    }
    update();
}

function format(s) {
    s = new String(s);
    s = s.replace(/(?=([0-9]{3})+$)/g, " ");
    return s;
}

function getServerLoad(i) {
    var st = stat.nodes[nodeNames[i].name];
    if (st) {
        return (st.online / nodeNames[i].maxUsers);
    } else {
        return 1000;
    }
}

function updateServer(i, lang) {
    var st = stat.nodes[nodeNames[i].name];
    var load = getServerLoad(i);
    var selectors = ["#server-" + lang + i];
    $(selectors).each(function () {
        $(this + " span").html(formatUsers(st, lang));
        var $btn = $(String(this));
        if (load >= 4) {
            $btn.attr("class", "disabled").bind('click', function (e) {
                e.preventDefault();
                return false;
            });
        } else {
            $btn.unbind('click');
            if (load > 1 && load < 4) {
                $btn.attr("class", "overloaded")/*.bind('click', function(e) {
         e.preventDefault();
         return false;
         })*/;
            } else {
                $btn.attr("class", "button").unbind('click');
            }
        }
    });
    return load < 4;
}

function formatUsers(st, lang) {
    var ret = "";
    switch (lang) {
        case "en":
            if (st) {
                ret += st.online;
                ret += " player";
                if (st.online != 1)
                    ret += "s";
            } else {
                ret = "Offline";
            }
            break;
        case "ru":
            if (st) {
                var endings = ["ов", "а"];
                var countString = new String("0" + st.online);
                ret += st.online;
                ret += " игрок";
                if (countString.substr(-2, 1) == 1) {
                    ret += endings[0];
                } else {
                    var lastNum = countString.substr(-1, 1);
                    if (lastNum == 1) {
                    } else if (lastNum >= 2 && lastNum <= 4) {
                        ret += endings[1];
                    } else {
                        ret += endings[0];
                    }
                }
            } else {
                ret = "Выключен";
            }
            break;
    }
    return ret;
}

function update() {
    for (var i in nodeNames) {
        updateServer(i, 'ru');
        updateServer(i, 'en');
    }

}

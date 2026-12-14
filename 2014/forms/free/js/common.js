function setGeoIpData(index) {
    var current = index || 0;
    if (current > 2) {
        current = 2;
    }
    var geoIPURLs = ["https://ipinfo.io/?callback=", "https://ifconfig.co/json", "https://ipapi.co/json/"];
    var search = [
        ['ip', 'hostname', 'city', 'region', 'country', 'org'], //ipinfo.io
        ['ip', 'hostname', 'city', 'none', 'country', 'none'], //ifconfig.co
        ['ip', 'none', 'city', 'region', 'country', 'org'] //ipapi.co
    ];
    var paste = ["ip", "hostname", "city", "region", "country", "org"];
    var getInfo = false;
    $.getJSON(geoIPURLs[current], function (json) {
        var data = search[current];
        for (var i in data) {
            var item = data[i];
            if (item && json[item]) {
                $('#' + paste[i]).val(json[item]);
                getInfo = true;
            }
        }
        if (!getInfo) {
            setGeoIpData(current + 1);
        }
    }).fail(function () {
        setGeoIpData(current + 1);
    });
}
var captchaUtil = {
    $hidden: null,
    captchaIsOk: false,
    responseSelector: '#g-recaptcha-response',
    init: function () {
        var self = this;
        self.$hidden = $('#captcha_hidden');
    },
    validateCAPTCHA: function (showError) {
        var self = this;
        var val = $(self.responseSelector).val();
        if (val) {
            self.$hidden.val(val);
            self.captchaIsOk = true;
        } else {
            self.$hidden.val('');
            self.captchaIsOk = false;
        }
        self.$hidden.blur();
    },
    resetCAPTCHA: function () {
        var self = this;
        grecaptcha.reset();
        self.captchaIsOk = false;
        $(self.responseSelector).val('');
        self.validateCAPTCHA();
    }
};
var verifyCallback = function () {
    captchaUtil.validateCAPTCHA(0);
};
var expiredCallback = function () {
    captchaUtil.resetCAPTCHA();
};

$(function () {
    setGeoIpData(0);
    $('#file_icon').on('click', function () {
        var $el = $('#file');
        $el.wrap('<form>').closest('form').get(0).reset();
        $el.unwrap();
        $el.blur();
    });
    $('#username').on('change blur', function () {
        var $item = $(this);
        var value = $item.val().trim();
        var $ok = $('#username_ok');
        var $not_ok = $('#username_not_ok');
        var $status = $('#username_status');
        if (value.length >= 3) {
            if (value != _global.username) {
                _global.username = value;
                $.getJSON('../../get_info/?user=' + value + ((_global.lang == 'br' || _global.lang == 'es') ? '&cluster=us' : '')).done(function (json) {
                    if (json.responseType === "OK") {
                        $item.val(json.response);
                        _global.username = json.response;
                        $status.val('yes');
                        $ok.show();
                        $not_ok.hide();
                    } else {
                        $status.val('no');
                        $not_ok.show();
                        $ok.hide();
                    }
                });
            }
        } else {
            $not_ok.hide();
            $ok.hide();
            $status.val('unknown');
        }
    });
    captchaUtil.init();

    $.formUtils.addValidator({
        name: 'my_captcha',
        validatorFunction: function (value, $el, config, language, $form) {
            var style = 'border-color: rgba(185, 74, 72, 0.75)';
            var $container = $('.g-recaptcha > div > div');
            if (captchaUtil.captchaIsOk) {
                $container.attr('style', '');
                return true;
            }
            $container.attr('style', style);
            return false;

        },
        errorMessage: _global.badMyCaptcha,
        errorMessageKey: 'badMyDates'
    });
    $.validate({
        modules: 'date, file'
    });

});

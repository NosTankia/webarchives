var SWFAddress = {};
var __value = getHashParams();
SWFAddress.getBaseURL = function() {
    return document.location.href.replace(document.location.hash,'');
}
SWFAddress.getValue = function() {
    return __value;
}
SWFAddress.getIds = function() {
    return [undefined];
}
SWFAddress.setValue = function(value) {
    __value = value;
    document.location.hash = '/' + value;
}
SWFAddress.reload = function() {
    document.location.reload();
}

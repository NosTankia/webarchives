const d = new Date();
let monthh = d.getMonth();
let dayy = d.getDate();
// from, to { lalala(); }
if (10 > monthh > 7 && dayy < 25) { document.getElementById("main").classList.add("fall"); }
if (monthh > 10 && dayy > 4 || monthh < 1 && dayy < 25) { document.getElementById("main").classList.add("winter"); }

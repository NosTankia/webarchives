const d = new Date();
let monthh = d.getMonth();
let dayy = d.getDate();
// from, to { lalala(); }
if (10 > monthh > 7 && dayy < 25) { document.getElementById("main").classList.add("fall"); }
if (monthh > 10 && dayy > 4 || monthh < 1 && dayy < 25) {
  // 2009-10
  if (document.body.innerHTML.includes('<td background="images/top.jpg">')) {
    let wint = document.body.innerHTML.replace('<td background="images/top.jpg">', '<td background="images/top_winter.jpg">');
    document.body.innerHTML = wint;
  }

  // 2011-13
  if (document.getElementById("main")) {
    document.getElementById("main").classList.add("winter");
  }
}

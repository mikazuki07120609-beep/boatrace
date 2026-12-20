document.addEventListener('DOMContentLoaded', function () {
	let width = $(window).width();
	$("body").css("zoom", width / 1457);
}, false);

// let dpr = window.devicePixelRatio;

// window.addEventListener("resize", function(event) {
// 	if (window.devicePixelRatio == dpr) {
// 		let width = $(window).width();
// 		$("html").css("zoom", width / 1457);
//     }
// }, false);
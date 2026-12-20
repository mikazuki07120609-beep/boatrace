$(function(){
	$(".js-outIframe").on('click', function(){
		var url = $(this).attr("data-url") || false;
		var target = $(this).attr("data-target") || false;
		if(url!=false){
			if(target != false){
				window.open(url, "_newtab");
			}else {
				window.parent.location.href = url;
			}
		}
	});
});
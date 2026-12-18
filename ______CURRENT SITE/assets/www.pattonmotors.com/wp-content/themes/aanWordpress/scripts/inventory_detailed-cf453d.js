let total_images = 0,
limit = 0,
offset = 0,
offset1 = 0,
listing_tags = [
	{ name: 'og:title', value: ''},
	{ name: 'og:description', value: ''},
	{ name: 'og:image', value: ''},
	{ name: 'og:image:type', value: ''},
	{ name: 'og:url', value: ''},
],
listing_title_tag = '',
getDetailed = (e, id) => {

	if (e)
		e.preventDefault();

 	vid = id.match(/-c-(\d*)\//)[1];

	$('#header').addClass('sticky');

	var t = $(window).scrollTop();
     
 	$('#page').fadeTo('fast', 0, function() {
    	$(this).css('display', 'none');
		window.scrollTo(0, 0);
	});
	

	
 	//$('html').css({overflow: 'hidden'});
 	$('#detailed_page_wrapper').css('display', 'block');
	$('#detailed_page').show("slow"); //.html(spin_gif);
	$.get( "/api/cars/"+ vid ).done( function( text ) {

		let detailed_title_tags = text.split("\n")[0],
		tags = JSON.parse(detailed_title_tags);
        text = text.replace(detailed_title_tags, '');

  		$('#detailed_page').html(text).ready(() => {
			is_listing_page = false;
			let new_hash = id;
			loc_tion = current_listing;
			loc_tion = loc_tion.split('/');

			//url = loc_tion[0] +"//"+ loc_tion[2] + new_hash;

			url = "https://"+ loc_tion[2] + new_hash;

			if (new_hash.match(/^xxx/) == null) {
                window.history.pushState( {}, null, url);
            }
			listing_tags.map((val, k) => {
			let tag_value = val.name == 'og:url' ? url : tags[val.name];
			listing_tags[k].value = $('meta[property="'+ val.name +'"]').attr('content');
			$('meta[property="'+ val.name +'"]').attr('content', tag_value);
			if (val.name == 'og:description') {
				$('meta[name="description"]').attr('content', tag_value);
			}
			})
			$('link[rel="canonical"]').attr('href', url);
 			document.title = tags['og:title'];

			datailedInit();
		});
	}).fail(function(jqXHR, textStatus, errorThrown) {
		console.error("Request failed: " + textStatus);
   		console.error("Error thrown: " + errorThrown);
	});
	console.log("after");
},
mainSliderHeightAdjust = () => {
	var smallest = 4000;
	$('.car-detail-slider').find('img').each((img, obj) => {
// console.log(obj.height, obj.clientHeight);
		if (obj.clientHeight > 0 && obj.clientHeight < smallest)
			smallest = obj.clientHeight;
	});
	$('.car-detail-slider').find('img').each((img, obj) => {
		if (obj.clientHeight > 0) {
			if (obj.clientHeight <= 1100)
				$('.car-detail-slider').css('height', smallest);
			else if (obj.height / obj.width > 0.8) {
				// $('.car-detail-slider').css('height', '750px');
				$(obj).attr('style', 'width: auto !important').css('height', smallest);
			}
		}
	})
},
adjustTilesImages = (container_id) => {
	let im_height = 0,
	maxHeight = 0,
	frames = $('#'+ container_id);
	frames.each(function (i, frame) {
		var img = $(frame).find('img')[0];
		if (img.height / img.width < 0.8 && img.clientHeight > im_height && $(frame).height() > maxHeight)
			maxHeight = $(frame).height();

		if (img.height / img.width < 0.8 && img.clientHeight > im_height)
			im_height = img.clientHeight
	});

	$('#'+ container_id).find('img').each((k, img) => {
		if (img.height / img.width > 0.8) {
			$(img).attr('style', 'width: auto !important').height(im_height);
		}
	});
	$('#'+ container_id).height(maxHeight);
},
datailedInit = () => {
	$('.nav-link').on('click', function(e){
		if (e.target.id == 'tab-D') {

			if ($('#pane-D').css('display') == 'none')
				$('#video > div > iframe').attr('src', videourl);
			else
				$('#video > div > iframe').attr('src', '');
		} else
			$('#video > div > iframe').attr('src', videourl.replace('autoplay=1', ''));
	});
	$('a[data-toggle="tab"]').on('shown.bs.tab', function (e) {
		$('#detailed_page').animate({
		 	scrollTop: document.getElementById("scroll_to").offsetTop - 120
		}, 1000)
	});
	if (typeof carfaxInit == 'function')
		carfaxInit();

    let set_accordable = () => {
        $('#option-list').accordable({
            openPanel: [1]
        });
    }
    if ($.isFunction($.fn.accordable) == false) {
        ((callback) => {
            let js = document.createElement("script");
            js.type = "text/javascript";
            js.src = '/wp-content/themes/aanWordpress/assets/js/jquery.accordable.min.js';
            js.onload = () => {
                callback();
            }
            document.body.appendChild(js);
        })(() => {
            set_accordable();
        })
    } else
        set_accordable();

	$('.element.questions  input').on('click', function(){
			$('#inquery_extra').slideDown();
	});
	
	$(".optionToggle").click(function(){
		$(this).next(".optionBlock").slideToggle("fast");
	});
	
	$(".contactUs").click(function(e){
		e.preventDefault();
		$(".ui-tabs-anchor[href='#contact']").click();
	});
	
	$("div.inventory-detailed-section .detail .btnBox a.view").on("click", function(e){
		e.preventDefault();
		$("a.contact").trigger("click");
		$('html, body').animate({
			scrollTop: $("#contact").offset().top
		}, 500);
	});
	
	$.fancybox.defaults.buttons = [
			'fullScreen',
			'slideShow',
			'thumbs',
			'close'
		];
	
	$("[data-fancybox]").fancybox({
		fullScreen: {
			autoStart: true
		},
		afterShow: function( instance, slide ) {
			$(".fancybox-is-zoomable .fancybox-slide--current").click();
		},
	});
	
/* full screen photo viewer */
	var fullscreen = false;
	$( '.fullscreen-photos').on( 'click', function( e ){
		e.preventDefault();
		var elem = $( 'section.fullscreen-photos-container' ).get(0);
		if (elem.requestFullscreen) {
			elem.requestFullscreen();
		} else if (elem.msRequestFullscreen) {
			elem.msRequestFullscreen();
		} else if (elem.mozRequestFullScreen) {
			elem.mozRequestFullScreen();
		} else if (elem.webkitRequestFullscreen) {
			elem.webkitRequestFullscreen();
		}
		$( 'section.fullscreen-photos-container' ).show();

		fullscreen = true;
	});
	$( 'section.fullscreen-photos-container .exit' ).on( 'click', function( e ){
		e.preventDefault();
		var elem = document;
		if (elem.exitFullscreen) {
			elem.exitFullscreen();
		} else if (elem.msExitFullscreen) {
			elem.msExitFullscreen();
		} else if (elem.mozExitFullScreen) {
			elem.mozExitFullScreen();
		} else if (document.mozCancelFullScreen) {
			elem.mozCancelFullScreen();
		} else if (elem.webkitExitFullscreen) {
			elem.webkitExitFullscreen();
		}
		fullscreen = false;
		$( 'section.fullscreen-photos-container' ).hide();
	});
	$( document ).bind('webkitfullscreenchange mozfullscreenchange fullscreenchange MSFullscreenChange', function(e) {
		var IFS =
			(typeof document.isFullScreen != "undefined") ? document.isFullScreen :
			(typeof document.webkitIsFullScreen != "undefined") ? document.webkitIsFullScreen :
			(typeof document.mozIsFullScreen != "undefined") ? document.mozIsFullScreen :
			(typeof document.msIsFullScreen != "undefined") ? document.msIsFullScreen : 
			false;
		if( !IFS && !fullscreen ) {
			$( 'section.fullscreen-photos-container' ).hide();
			fullscreen = false;
		}
		if( fullscreen ) {
			fullscreen = false;
		}
	});

	$(".featureItem b").click(function(){
		$(this).toggleClass("active").next("div").slideToggle();
	});
	$(".featureItem b").eq(0).click();
	
	//-----Lower set of images-------------
	offset1 = parseInt(limit),
	hasmoreimages = parseInt(total_images) > parseInt(limit) ? true : false;

	//$('#detailed_page_wrapper').css('height', window.innerHeight - $('#header').innerHeight());


	$(window).scroll(function() {

		if (hasmoreimages) {
			hasmoreimages = false;
			$.get( "/api/cars/"+ vid +"?action=getImages&limit="+ limit +"&offset="+ offset1 +"&size=f" ).done( function( text ) {

				text = JSON.parse(text);
				offset1 = parseInt(offset1) + parseInt(limit);
			
				for (var i in text) {

					$('#photos').append('\
								<div class="photo col-md-6 col-lg-4 mb-3" onclick="openFancybox('+ (parseInt(i) + parseInt(offset1) - parseInt(limit)) +')">\
									<img class="full img-fluid w-100" src="'+ text[i].url +'" alt="'+ text[i].alt +'" />\
								</div>');
				}
				hasmoreimages = total_images > offset1 ? true : false;
			});
		}
		// adjustTilesImages('photos');
	});
	checkPinned();
    getImages();
},
openFancybox = (i) => {
	$('#fancypic_'+ i).click();
},
loading = true,
getImages = () => {

	loading = true;

	$.get( "/api/cars/"+ vid +"?action=getImages&limit="+ limit +"&offset="+offset +"&size=l" ).done( function( text ) {
		text = JSON.parse(text);
		for (var i in text) {
			if (offset == 0) {
				if (i < 1) continue;
				$('.car-detail-slider').append('\
						<div class="photo" onclick="openFancybox('+ i +')">\
							<img class="full" src="'+ text[i].url +'" alt="'+ text[i].alt +'" />\
						</div>');
			} else {
				$('.car-detail-slider').owlCarousel('add', '\
						<div class="photo" onclick="openFancybox('+ i +')">\
							<img class="full" src="'+ text[i].url +'" alt="'+ text[i].alt +'" />\
						</div>')
				.owlCarousel('update');
			}
		}

		// adjustTilesImages('photos');

		loading = false;

		if (offset == 0) {
			setTimeout(() => {
				$(".car-detail-slider").owlCarousel({
					nav: true,
					dots: false,
					loop: false,
					rewind: true,
					autoHeight: true,
					slideSpeed: 300,
					paginationSpeed: 400,
					responsiveClass: true,
					autoplay: true,
					autoplayTimeout: 5000,
					autoplayHoverPause: false,
					animateOut: "fadeOut",
					responsive: {
						0: {
							items: 1,
						},
					},
				});
			}, 500);
		}

		offset = parseInt(offset) + parseInt(limit);

		$('.owl-next').on('click', function() {
            loadNext();
		});
	});
},
moveToContcts = () => {
	$('#detailed_page').animate({
        /*scroll*/Top: $('#tabs').offset().top - 100
    }, 1000);

	$('.contact').trigger('click');
},
count = 0,
loadNext = () => {
    count++;

	if (!loading && count >= limit - 1) {
		count = 0;
		getImages();
	}
},
backToListing = (id) => {
	if ($('#container').text().trim().length < 50
		&& typeof getListingPage == 'function'
	)
		getListingPage();

	if (current_listing.length < 2)
		location.href = 'inventory';
    
 	$('#page').css({opacity: '1',display:'block'});

    // Temporarily disable smooth scrolling
    const htmlStyles = window.getComputedStyle(document.querySelector("html"));
    const smoothScroll = htmlStyles.getPropertyValue("scroll-behavior");
    document.querySelector("html").style["scroll-behavior"] = "auto";

    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView(true);
		window.scrollBy(0, -200);
    }

    // Re-enable smooth scrolling
    document.querySelector("html").style["scroll-behavior"] = smoothScroll;

 	$('html').css({overflow: 'auto'});

 	$('#detailed_page_wrapper').css('display', 'none');
	$('#detailed_page').hide().html('');

	is_listing_page = true;

	window.history.pushState( {}, null, current_listing);

	listing_tags.map((val, k) => {
		if (val.name == 'og:url')
			val.value = current_listing;

		$('meta[property="'+ val.name +'"]').attr('content', val.value);
		if (val.name == 'og:description') {
			$('meta[name="description"]').attr('content', val.value);
		}
	})
    $('link[rel="canonical"]').attr('href', current_listing);
    document.title = listing_title_tag;
},
toggleOptions = (obj) => {
	
	if (obj.innerHTML == 'Open All') {
		$('.featureItem').find('b').addClass('active');
		$('.featureItem > div:not(.clearfix)').show('slow');
		obj.innerHTML = 'Close All';
	} else {
		$('.featureItem').find('b').removeClass('active');
		$('.featureItem > div:not(.clearfix)').hide('slow');
		obj.innerHTML = 'Open All';
	}
},
showSticker = (vid) => {
    $.post('https://reseller.aansupport.com/controlpanel/vms/build_sticker.php?cid='+ vid, 
        {
            db: 'woodburyautosal', 
            dblogin: 'wdbrytsls'
            
        }, function (data) {
        var w = window.open('about:blank');
        w.document.open();
        w.document.write(data);
        w.document.close();
    });
}

$(document).ready(function(e) {
	if (vid > 0)
		getDetailed(false, 'xxx-c-'+ vid +'/', true);

	else {
        current_listing = window.location.href;
        listing_title_tag = document.title;
    }

	$(".optionToggle").click(function(e){
		e.preventDefault();
		$("#tabs li a").eq(0).click();
		$(this).next(".optionBlock").slideToggle("fast");
	});
	
	$(".contactUs").click(function(e){
		e.preventDefault();
		$(".ui-tabs-anchor[href='#contact']").click();
	});
	
	$("div.inventory-detailed-section .detail .btnBox a.view").on("click", function(e){
		e.preventDefault();
		$("a.contact").trigger("click");
		$('html, body').animate({
			scrollTop: $("#contact").offset().top
		}, 500);
	});
});
window.onpopstate = function (event) {
	var loc = document.location.href.match(/-c-(\d*)\//);
	if (loc != null) {
		getDetailed(false, document.location.href);
	} else if (is_listing_page) { 
		readHash();
		getSearchResults();
	} else backToListing();
};

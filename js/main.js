if (typeof AOS !== 'undefined') {
	AOS.init({
		duration: 800,
		easing: 'slide'
	});
}

// Light / dark theme toggle
(function () {
	var root = document.documentElement;
	var toggles = document.querySelectorAll('#theme-toggle');

	function currentTheme() {
		return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
	}

	function syncLabels(theme) {
		toggles.forEach(function (btn) {
			var next = theme === 'dark' ? 'light' : 'dark';
			btn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
			var text = btn.querySelector('.theme-toggle__text');
			if (text) {
				text.textContent = next === 'light' ? 'Light mode' : 'Night mode';
			}
		});
	}

	function setTheme(theme) {
		root.setAttribute('data-theme', theme);
		try {
			localStorage.setItem('theme', theme);
		} catch (err) { /* ignore */ }
		syncLabels(theme);
	}

	syncLabels(currentTheme());

	toggles.forEach(function (btn) {
		btn.addEventListener('click', function () {
			setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
		});
	});
})();

(function($) {

	"use strict";

	try {
		$(window).stellar({
			responsive: true,
			parallaxBackgrounds: true,
			parallaxElements: true,
			horizontalScrolling: false,
			hideDistantElements: false,
			scrollProperty: 'scroll'
		});
	} catch (err) {
		/* stellar is optional; don't block other scripts */
	}


	var fullHeight = function() {

		$('.js-fullheight').css('height', $(window).height());
		$(window).resize(function(){
			$('.js-fullheight').css('height', $(window).height());
		});

	};
	fullHeight();

	// loader
	var loader = function() {
		setTimeout(function() { 
			if($('#ftco-loader').length > 0) {
				$('#ftco-loader').removeClass('show');
			}
		}, 1);
	};
	loader();

	// Scrollax
   $.Scrollax();



	// Mobile drawer navigation
	var mobileDrawer = function() {
		var burger = document.getElementById('nav-burger');
		var closeBtn = document.getElementById('nav-close');
		var overlay = document.getElementById('nav-overlay');
		var drawer = document.getElementById('mobile-drawer');
		if (!burger || !drawer) {
			return;
		}

		function openNav() {
			document.body.classList.add('nav-open');
			burger.setAttribute('aria-expanded', 'true');
			drawer.setAttribute('aria-hidden', 'false');
			if (overlay) {
				overlay.hidden = false;
			}
		}

		function closeNav() {
			document.body.classList.remove('nav-open');
			burger.setAttribute('aria-expanded', 'false');
			drawer.setAttribute('aria-hidden', 'true');
			if (overlay) {
				overlay.hidden = true;
			}
		}

		burger.addEventListener('click', openNav);
		if (closeBtn) {
			closeBtn.addEventListener('click', closeNav);
		}
		if (overlay) {
			overlay.addEventListener('click', closeNav);
		}

		drawer.querySelectorAll('a[href^="#"]').forEach(function (link) {
			link.addEventListener('click', function () {
				closeNav();
			});
		});

		document.addEventListener('keydown', function (event) {
			if (event.key === 'Escape') {
				closeNav();
			}
		});
	};
	mobileDrawer();

	var onePageClick = function() {
		$(document).on('click', '#ftco-nav a[href^="#"], .mobile-drawer a[href^="#"]', function (event) {
	    event.preventDefault();

	    var href = $.attr(this, 'href');
	    var $target = $(href);

	    if ($target.length) {
		    $('html, body').animate({
		        scrollTop: $target.offset().top - 70
		    }, 500);
	    }

			$('.mobile-drawer__link').removeClass('is-active');
			if ($(this).hasClass('mobile-drawer__link')) {
				$(this).addClass('is-active');
			}
		});
	};

	onePageClick();

	// Experience accordion
	var experienceAccordion = function() {
		var items = document.querySelectorAll('.experience-item');
		if (!items.length) {
			return;
		}

		items.forEach(function (item) {
			var toggle = item.querySelector('.experience-item__toggle');
			if (!toggle) {
				return;
			}

			toggle.addEventListener('click', function () {
				var isOpen = item.classList.contains('is-open');

				items.forEach(function (other) {
					other.classList.remove('is-open');
					var otherToggle = other.querySelector('.experience-item__toggle');
					if (otherToggle) {
						otherToggle.setAttribute('aria-expanded', 'false');
					}
				});

				if (!isOpen) {
					item.classList.add('is-open');
					toggle.setAttribute('aria-expanded', 'true');
				}
			});
		});
	};
	experienceAccordion();

	// Skill rings animate when scrolled into view
	var skillBars = function() {
		var chips = document.querySelectorAll('.skill-card, .skill-chip');
		if (!chips.length || !('IntersectionObserver' in window)) {
			chips.forEach(function (chip) { chip.classList.add('is-inview'); });
			return;
		}

		var observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-inview');
					observer.unobserve(entry.target);
				}
			});
		}, { threshold: 0.35 });

		chips.forEach(function (chip) { observer.observe(chip); });
	};
	skillBars();

	var carousel = function() {
		if ($('.home-slider').length) {
			$('.home-slider').owlCarousel({
				loop:true,
				autoplay: true,
				margin:0,
				animateOut: 'fadeOut',
				animateIn: 'fadeIn',
				nav:false,
				autoplayHoverPause: false,
				items: 1,
				navText : ["<span class='ion-md-arrow-back'></span>","<span class='ion-chevron-right'></span>"],
				responsive:{
					0:{ items:1 },
					600:{ items:1 },
					1000:{ items:1 }
				}
			});
		}

		if ($('.projects-carousel').length) {
			$('.projects-carousel').owlCarousel({
				loop: true,
				autoplay: true,
				autoplayTimeout: 3500,
				autoplayHoverPause: true,
				margin: 18,
				nav: true,
				dots: true,
				smartSpeed: 650,
				navText: ["‹", "›"],
				responsive: {
					0: { items: 1 },
					768: { items: 2 }
				}
			});
		}
	};
	carousel();

	$('nav .dropdown').hover(function(){
		var $this = $(this);
		// 	 timer;
		// clearTimeout(timer);
		$this.addClass('show');
		$this.find('> a').attr('aria-expanded', true);
		// $this.find('.dropdown-menu').addClass('animated-fast fadeInUp show');
		$this.find('.dropdown-menu').addClass('show');
	}, function(){
		var $this = $(this);
			// timer;
		// timer = setTimeout(function(){
			$this.removeClass('show');
			$this.find('> a').attr('aria-expanded', false);
			// $this.find('.dropdown-menu').removeClass('animated-fast fadeInUp show');
			$this.find('.dropdown-menu').removeClass('show');
		// }, 100);
	});


	$('#dropdown04').on('show.bs.dropdown', function () {
	  console.log('show');
	});

	// scroll
	var scrollWindow = function() {
		$(window).scroll(function(){
			var $w = $(this),
					st = $w.scrollTop(),
					navbar = $('.ftco_navbar'),
					sd = $('.js-scroll-wrap');

			if (st > 150) {
				if ( !navbar.hasClass('scrolled') ) {
					navbar.addClass('scrolled');	
				}
			} 
			if (st < 150) {
				if ( navbar.hasClass('scrolled') ) {
					navbar.removeClass('scrolled sleep');
				}
			} 
			if ( st > 350 ) {
				if ( !navbar.hasClass('awake') ) {
					navbar.addClass('awake');	
				}
				
				if(sd.length > 0) {
					sd.addClass('sleep');
				}
			}
			if ( st < 350 ) {
				if ( navbar.hasClass('awake') ) {
					navbar.removeClass('awake');
					navbar.addClass('sleep');
				}
				if(sd.length > 0) {
					sd.removeClass('sleep');
				}
			}
		});
	};
	scrollWindow();

	

	var counter = function() {
		
		$('#section-counter, .hero-wrap, .ftco-counter, .ftco-about').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {

				var comma_separator_number_step = $.animateNumber.numberStepFactories.separator(',')
				$('.number').each(function(){
					var $this = $(this),
						num = $this.data('number');
						console.log(num);
					$this.animateNumber(
					  {
					    number: num,
					    numberStep: comma_separator_number_step
					  }, 7000
					);
				});
				
			}

		} , { offset: '95%' } );

	}
	counter();


	var contentWayPoint = function() {
		var i = 0;
		$('.ftco-animate').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {
				
				i++;

				$(this.element).addClass('item-animate');
				setTimeout(function(){

					$('body .ftco-animate.item-animate').each(function(k){
						var el = $(this);
						setTimeout( function () {
							var effect = el.data('animate-effect');
							if ( effect === 'fadeIn') {
								el.addClass('fadeIn ftco-animated');
							} else if ( effect === 'fadeInLeft') {
								el.addClass('fadeInLeft ftco-animated');
							} else if ( effect === 'fadeInRight') {
								el.addClass('fadeInRight ftco-animated');
							} else {
								el.addClass('fadeInUp ftco-animated');
							}
							el.removeClass('item-animate');
						},  k * 50, 'easeInOutExpo' );
					});
					
				}, 100);
				
			}

		} , { offset: '95%' } );
	};
	contentWayPoint();

	// magnific popup
	$('.image-popup').magnificPopup({
    type: 'image',
    closeOnContentClick: true,
    closeBtnInside: false,
    fixedContentPos: true,
    mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
     gallery: {
      enabled: true,
      navigateByImgClick: true,
      preload: [0,1] // Will preload 0 - before current, and 1 after the current image
    },
    image: {
      verticalFit: true
    },
    zoom: {
      enabled: true,
      duration: 300 // don't foget to change the duration also in CSS
    }
  });

  $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
    disableOn: 700,
    type: 'iframe',
    mainClass: 'mfp-fade',
    removalDelay: 160,
    preloader: false,

    fixedContentPos: false
  });

  var footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  var contactForm = function() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var status = document.getElementById('contact-form-status');
    var toEmail = 'garciapetrenella@gmail.com';

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      var name = (document.getElementById('contact-name').value || '').trim();
      var email = (document.getElementById('contact-email').value || '').trim();
      var subject = (document.getElementById('contact-subject').value || '').trim();
      var message = (document.getElementById('contact-message').value || '').trim();

      if (!name || !email || !subject || !message) {
        if (status) {
          status.textContent = 'Please fill in all fields.';
          status.className = 'contact-modern__hint is-error';
        }
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (status) {
          status.textContent = 'Please enter a valid email address.';
          status.className = 'contact-modern__hint is-error';
        }
        return;
      }

      var body =
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n\n' +
        message;

      var mailto =
        'mailto:' + encodeURIComponent(toEmail) +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      if (status) {
        status.textContent = 'Opening your email app…';
        status.className = 'contact-modern__hint is-ok';
      }

      window.location.href = mailto;
    });
  };
  contactForm();

})(jQuery);


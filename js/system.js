// Theme    : Lantern - Responsive vCard & Resume Template
//	Theme URI: http://themeforest.net/user/lanternthemes
//	Description: This javascript file is using as a settings file. This file includes the sub scripts for the javascripts used in this template.
//	Version: 1.0
//	Author: Lantern Themes
//	Author URI: http://themeforest.net/user/lanternthemes
//	Tags:
//  ====================================================================

//	TABLE OF CONTENTS
//	---------------------------
//	 01. Preloader
//	 02. Adding fixed position to header
//   03. Easy Tab
//	 04. Menu Toggle
//	 05. Testimonial Carousel
//	 06. Image Popup

//  ====================================================================

(function() {
    "use strict";

    // ------------------- 01 Preloader ---------------------
    // --------------------------------------------------------

    $(window).on("load", function() {
        if ($("#loader").length) $("#loader").fadeOut();
        if ($("#mask").length) $("#mask").delay(1000).fadeOut("slow");
    });


    // ---------- 02 Adding fixed position to header ----------
    // --------------------------------------------------------

    $(document).scroll(function() {
        if ($(document).scrollTop() >= 1) {
            $('.header-area').addClass('navbar-fixed-top');
            $('html').addClass('has-fixed-nav');
        } else {
            $('.header-area').removeClass('navbar-fixed-top');
            $('html').removeClass('has-fixed-nav');
        }
    });

    // --------------------- 03 Easy Tab ----------------------
    // --------------------------------------------------------

    $(document).ready(function($) {
        $('#tab-container').easytabs({
            updateHash: false
        });
        $('.view-profile').click(function(e) {
            e.preventDefault();
            $('#tab-container').easytabs('select', '#profile');
        });
    });

    // -------------------- 04 Menu Toggle --------------------
    // --------------------------------------------------------

    $(".nav-toggle").click(function(e) {
        e.preventDefault();
        e.stopPropagation();
        $(".navigation-area").toggle();
    });

    // Close mobile burger menu after choosing a section
    $(".navigation-area ul li a").click(function() {
        if (window.matchMedia("(max-width: 991px)").matches) {
            $(".navigation-area").hide();
        }
    });

    // Close when tapping outside the menu / burger
    $(document).on("click", function(e) {
        if (!window.matchMedia("(max-width: 991px)").matches) return;
        if ($(e.target).closest(".navigation-area, .nav-toggle, .header-actions").length) return;
        $(".navigation-area").hide();
    });

    // --------------- 05 Testimonial Carousel ----------------
    // --------------------------------------------------------

    $('.carousel').carousel({
        interval: 5000
    })

    // -------------------- 06 Image Popup --------------------
    // --------------------------------------------------------



})(jQuery);
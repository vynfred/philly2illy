// Hamburger Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');

    if (hamburger && nav) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            nav.classList.toggle('active');
        });

        // Close menu when clicking on nav links
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
            }
        });
    }

// Media Carousel Functionality
    // Hero Video Functionality
    const heroVideoDesktop = document.getElementById('heroVideoDesktop');
    const heroVideoMobile = document.getElementById('heroVideoMobile');
    const videoLoading = document.getElementById('videoLoading');

    // Determine which video to use based on screen size
    function getCurrentVideo() {
        return window.innerWidth > 768 ? heroVideoDesktop : heroVideoMobile;
    }

    function setupVideo(video) {
        if (!video) return;

        // Function to hide loading spinner
        function hideLoadingSpinner() {
            video.classList.add('loaded');
            if (videoLoading) {
                videoLoading.classList.add('hidden');
                videoLoading.style.display = 'none';
            }
        }

        // Multiple event listeners to ensure spinner is hidden
        video.addEventListener('canplay', function() {
            video.play().catch(e => {
                console.log('Hero video autoplay failed:', e);
                // If autoplay fails, try to play on user interaction
                document.addEventListener('click', function() {
                    video.play().catch(e => console.log('Hero video play failed:', e));
                }, { once: true });
            });
        });

        // Hide loading spinner when video starts playing
        video.addEventListener('playing', hideLoadingSpinner);

        // Also hide on loadeddata (when first frame is loaded)
        video.addEventListener('loadeddata', hideLoadingSpinner);

        // Add error handling
        video.addEventListener('error', function(e) {
            console.error('Hero video error:', e);
            hideLoadingSpinner();
        });

        // Load and try to play
        video.load();
        video.play().catch(e => console.log('Initial play attempt failed:', e));
    }

    if ((heroVideoDesktop || heroVideoMobile) && videoLoading) {
        // Show loading spinner initially
        videoLoading.style.display = 'flex';

        // Setup both videos
        setupVideo(heroVideoDesktop);
        setupVideo(heroVideoMobile);

        // Hide after a timeout as fallback
        setTimeout(function() {
            const currentVideo = getCurrentVideo();
            if (currentVideo && !currentVideo.paused) {
                currentVideo.classList.add('loaded');
                if (videoLoading) {
                    videoLoading.classList.add('hidden');
                    videoLoading.style.display = 'none';
                }
            }
        }, 3000);

        // Handle window resize to switch videos if needed
        window.addEventListener('resize', function() {
            const currentVideo = getCurrentVideo();
            if (currentVideo && currentVideo.paused) {
                currentVideo.play().catch(e => console.log('Video play on resize failed:', e));
            }
        });
    }
    const slides = document.querySelectorAll('.media__carousel-slide');
    const prevBtn = document.querySelector('.media__carousel-btn--prev');
    const nextBtn = document.querySelector('.media__carousel-btn--next');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    // Initialize first slide
    showSlide(0);

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Manual navigation only - no auto-advance

    // Click on side videos to navigate to them
    const mediaSlides = document.querySelectorAll('.media__carousel-slide');
    mediaSlides.forEach((slide, slideIndex) => {
        const posts = slide.querySelectorAll('.media__post');
        posts.forEach((post, postIndex) => {
            // Only make side videos (not center) clickable for navigation
            if (postIndex !== 2) { // Center is index 2
                post.addEventListener('click', function() {
                    // Calculate which slide to show based on clicked video position
                    let targetSlide = currentSlide;
                    if (postIndex < 2) {
                        // Clicked on left side, go to previous slide
                        targetSlide = (currentSlide - 1 + slides.length) % slides.length;
                    } else if (postIndex > 2) {
                        // Clicked on right side, go to next slide
                        targetSlide = (currentSlide + 1) % slides.length;
                    }
                    currentSlide = targetSlide;
                    showSlide(currentSlide);
                });
            }
        });
    });

    // Video interaction handling
    const videos = document.querySelectorAll('.media__post video');
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    videos.forEach((video, index) => {
        // Set initial opacity to 0 for smooth loading
        video.style.opacity = '0';
        video.style.transition = 'opacity 0.3s ease';

        // Load first frame immediately
        video.addEventListener('loadedmetadata', function() {
            // Set to first frame and show video
            this.currentTime = 0.1;
            this.style.opacity = '1';
        });

        // Progressive loading strategy
        if (index < 3) {
            // Load first 3 videos immediately
            video.preload = 'auto';
            video.load();
        } else {
            // Load others on demand
            video.preload = 'metadata';
        }

        // Intersection Observer for lazy loading
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const vid = entry.target;
                    if (vid.preload === 'metadata') {
                        vid.preload = 'auto';
                        vid.load();
                    }
                }
            });
        }, { threshold: 0.1 });

        observer.observe(video);

        if (isMobile) {
            // Mobile: Click to play/pause, no autoplay on hover
            video.addEventListener('click', function(e) {
                e.preventDefault();
                if (this.paused) {
                    // Pause all other videos first
                    videos.forEach(v => {
                        if (v !== this && !v.paused) {
                            v.pause();
                            v.currentTime = 0;
                        }
                    });
                    this.play().catch(e => console.log('Video play failed:', e));
                } else {
                    this.pause();
                    this.currentTime = 0;
                }
            });
        } else {
            // Desktop: hover to play
            video.addEventListener('mouseenter', function() {
                // Pause all other videos first
                videos.forEach(v => {
                    if (v !== this && !v.paused) {
                        v.pause();
                        v.currentTime = 0;
                    }
                });
                this.play().catch(e => console.log('Video play failed:', e));
            });

            video.addEventListener('mouseleave', function() {
                this.pause();
                this.currentTime = 0;
            });
        }

        // Handle video loading errors gracefully
        video.addEventListener('error', function(e) {
            console.log('Video loading error:', e);
            this.style.opacity = '0.5';
            this.style.backgroundColor = '#333';
        });
    });

    // Hero Read More/Less Functionality
    const readMoreBtn = document.getElementById('readMoreBtn');
    const readLessBtn = document.getElementById('readLessBtn');
    const heroIntro = document.getElementById('heroIntro');
    const heroExpanded = document.getElementById('heroExpanded');

    if (readMoreBtn && readLessBtn && heroIntro && heroExpanded) {
        readMoreBtn.addEventListener('click', function() {
            heroIntro.style.display = 'none';
            heroExpanded.style.display = 'block';
        });

        readLessBtn.addEventListener('click', function() {
            heroExpanded.style.display = 'none';
            heroIntro.style.display = 'block';
        });
    }

    // Testimonials Carousel
    const testimonialItems = document.querySelectorAll('.testimonial__item');
    const testimonialDots = document.querySelectorAll('.testimonial__dot');
    let currentTestimonial = 0;

    function showTestimonial(index) {
        testimonialItems.forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });
        testimonialDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonialItems.length;
        showTestimonial(currentTestimonial);
    }

    // Add click handlers to dots for manual navigation
    if (testimonialItems.length > 0) {
        testimonialDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentTestimonial = index;
                showTestimonial(currentTestimonial);
            });
        });

        // Auto-advance testimonials every 32 seconds (4x longer)
        setInterval(nextTestimonial, 32000);
    }



    // Function to show thank you message
    function showThankYouMessage(form) {
        // Create thank you message element
        const thankYouMessage = document.createElement('div');
        thankYouMessage.className = 'contact__thank-you';
        thankYouMessage.innerHTML = `
            <div class="contact__thank-you-content">
                <h3>Thank You!</h3>
                <p>Your message has been sent successfully. Phil will get back to you soon!</p>
                <button class="btn btn--secondary contact__new-message-btn">Send Another Message</button>
            </div>
        `;

        // Hide the form and show thank you message
        form.style.display = 'none';
        form.parentNode.appendChild(thankYouMessage);

        // Add click handler to "Send Another Message" button
        const newMessageBtn = thankYouMessage.querySelector('.contact__new-message-btn');
        newMessageBtn.addEventListener('click', function() {
            form.style.display = 'block';
            thankYouMessage.remove();
            form.reset();
        });
    }

    // Check for success parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === 'true') {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            // Track form submission from URL parameter (return visits)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submit_return', {
                    event_category: 'Contact',
                    event_label: 'Contact Form Return Visit',
                    value: 1
                });
            }

            showThankYouMessage(contactForm);
        }
        // Remove success parameter from URL
        window.history.replaceState({}, document.title, window.location.pathname);
    }

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;

            // Show loading state
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;

            try {
                const formData = new FormData(contactForm);

                // Validate required fields
                const name = formData.get('name') || '';
                const email = formData.get('email') || '';

                if (!name || !email) {
                    alert('Please fill in your name and email address.');
                    return;
                }

                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    // Track successful form submission in Google Analytics
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'form_submit', {
                            event_category: 'Contact',
                            event_label: 'Contact Form Submission',
                            value: 1
                        });

                        // Also track as a conversion
                        gtag('event', 'conversion', {
                            send_to: 'G-CZNZM8WS2H',
                            event_category: 'Lead',
                            event_label: 'Contact Form Lead'
                        });
                    }

                    showThankYouMessage(contactForm);
                } else {
                    const data = await response.json();
                    if (data.errors) {
                        alert('There was an error with your submission: ' + data.errors.map(error => error.message).join(', '));
                    } else {
                        throw new Error('Form submission failed');
                    }
                }
            } catch (error) {
                console.error('Form submission error:', error);
                alert('Sorry, there was an error sending your message. Please try again or contact Phil directly at phillipctomlinson@gmail.com');
            } finally {
                // Reset button state
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        });
    }

    // Smooth scrolling for navigation links with header offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = 80; // Fixed header height
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Google Analytics Event Tracking for CTA buttons
    // Track "Book Boston's Top DJ" button clicks
    const ctaButtons = document.querySelectorAll('.hero__cta, .btn[href*="contact"], a[href="#contact"]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    event_category: 'CTA',
                    event_label: 'Book DJ Button Click',
                    event_action: 'click'
                });
            }
        });
    });

    // Track "See more of Phil" button clicks
    const socialCTA = document.querySelector('.media__cta');
    if (socialCTA) {
        socialCTA.addEventListener('click', function() {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    event_category: 'Social',
                    event_label: 'Instagram Link Click',
                    event_action: 'external_link'
                });
            }
        });
    }

    // Track phone number clicks (if any)
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    event_category: 'Contact',
                    event_label: 'Phone Number Click',
                    event_action: 'phone_call'
                });
            }
        });
    });

    // Track email clicks
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    event_category: 'Contact',
                    event_label: 'Email Link Click',
                    event_action: 'email'
                });
            }
        });
    });
});

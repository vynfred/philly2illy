// Main JavaScript functionality for Philly2Illy DJ Website

class Philly2IllyWebsite {
  constructor() {
    this.init();
  }

  init() {
    this.setupNavigation();
    this.setupMobileMenu();
    this.setupSmoothScrolling();
    this.setupScrollEffects();
    this.setupMediaCarousel();
    this.setupTestimonials();
  }

  setupNavigation() {
    const navLinks = document.querySelectorAll('.nav__link');
    const sections = document.querySelectorAll('section[id]');

    // Highlight active navigation link based on scroll position
    window.addEventListener('scroll', () => {
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    });
  }

  setupMobileMenu() {
    const navToggle = document.querySelector('.nav__toggle');
    const navMenu = document.querySelector('.nav__menu');
    const navLinks = document.querySelectorAll('.nav__link');

    if (!navToggle || !navMenu) return;

    // Toggle mobile menu
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
      document.body.classList.toggle('menu-open');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.classList.remove('menu-open');
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (event) => {
      if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.classList.remove('menu-open');
      }
    });
  }

  setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = targetSection.offsetTop - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  setupScrollEffects() {
    // Add scroll-based animations and effects
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      observer.observe(section);
    });

    // Header background on scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  setupMediaCarousel() {
    const carousel = document.querySelector('.media__carousel');
    const slides = document.querySelectorAll('.media__carousel-slide');
    const prevBtn = document.querySelector('.media__carousel-btn--prev');
    const nextBtn = document.querySelector('.media__carousel-btn--next');

    console.log('Media carousel setup:', { carousel, slides: slides.length, prevBtn, nextBtn });

    if (!carousel || slides.length === 0) {
      console.log('Media carousel not found or no slides');
      return;
    }

    let currentSlide = 0;
    const totalSlides = slides.length;

    // Auto-advance carousel
    let autoAdvanceInterval;

    const showSlide = (index) => {
      slides.forEach((slide, i) => {
        slide.classList.remove('active', 'prev');
        if (i === index) {
          slide.classList.add('active');
        } else if (i === (index - 1 + totalSlides) % totalSlides) {
          slide.classList.add('prev');
        }
      });
    };

    const nextSlide = () => {
      currentSlide = (currentSlide + 1) % totalSlides;
      showSlide(currentSlide);
    };

    const prevSlide = () => {
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      showSlide(currentSlide);
    };

    const startAutoAdvance = () => {
      autoAdvanceInterval = setInterval(nextSlide, 4000); // 4 seconds
    };

    const stopAutoAdvance = () => {
      clearInterval(autoAdvanceInterval);
    };

    // Event listeners
    nextBtn.addEventListener('click', () => {
      stopAutoAdvance();
      nextSlide();
      startAutoAdvance();
    });

    prevBtn.addEventListener('click', () => {
      stopAutoAdvance();
      prevSlide();
      startAutoAdvance();
    });

    // Pause auto-advance on hover
    carousel.addEventListener('mouseenter', stopAutoAdvance);
    carousel.addEventListener('mouseleave', startAutoAdvance);

    // Initialize
    showSlide(currentSlide);
    startAutoAdvance();
  }

  setupTestimonials() {
    const testimonialsGrid = document.querySelector('.testimonials__grid');
    
    if (!testimonialsGrid) return;

    // Sample testimonials (replace with actual testimonials)
    const testimonials = [
      {
        name: 'Sarah & Mike Johnson',
        event: 'Wedding Reception',
        text: 'Philly2Illy made our wedding absolutely perfect! The music selection was spot-on and kept everyone dancing all night long.',
        rating: 5
      },
      {
        name: 'Corporate Events Inc.',
        event: 'Company Party',
        text: 'Professional, reliable, and incredibly talented. Our annual company party was a huge success thanks to the amazing music.',
        rating: 5
      },
      {
        name: 'Jennifer Martinez',
        event: 'Birthday Party',
        text: 'From start to finish, the service was exceptional. Great communication and the perfect soundtrack for our celebration.',
        rating: 5
      }
    ];

    // Create testimonial items
    testimonials.forEach(testimonial => {
      const testimonialItem = document.createElement('div');
      testimonialItem.className = 'testimonial__item';
      
      const stars = '★'.repeat(testimonial.rating) + '☆'.repeat(5 - testimonial.rating);
      
      testimonialItem.innerHTML = `
        <div class="testimonial__content">
          <div class="testimonial__stars">${stars}</div>
          <p class="testimonial__text">"${testimonial.text}"</p>
          <div class="testimonial__author">
            <strong>${testimonial.name}</strong>
            <span class="testimonial__event">${testimonial.event}</span>
          </div>
        </div>
      `;
      
      testimonialsGrid.appendChild(testimonialItem);
    });
  }

  openLightbox(src, alt) {
    // Simple lightbox implementation
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
      <div class="lightbox__backdrop">
        <div class="lightbox__content">
          <img src="${src}" alt="${alt}">
          <button class="lightbox__close">&times;</button>
        </div>
      </div>
    `;

    // Add styles
    lightbox.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: var(--z-modal);
      display: flex;
      align-items: center;
      justify-content: center;
    `;

    const backdrop = lightbox.querySelector('.lightbox__backdrop');
    backdrop.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
    `;

    const content = lightbox.querySelector('.lightbox__content');
    content.style.cssText = `
      position: relative;
      max-width: 90%;
      max-height: 90%;
    `;

    const img = lightbox.querySelector('img');
    img.style.cssText = `
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    `;

    const closeBtn = lightbox.querySelector('.lightbox__close');
    closeBtn.style.cssText = `
      position: absolute;
      top: -40px;
      right: 0;
      background: none;
      border: none;
      color: white;
      font-size: 30px;
      cursor: pointer;
    `;

    // Close handlers
    const closeLightbox = () => {
      document.body.removeChild(lightbox);
      document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeLightbox);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });

    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    document.body.appendChild(lightbox);
  }
}

// Initialize the website functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  new Philly2IllyWebsite();
});

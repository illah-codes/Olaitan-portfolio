// ==================== Mobile Menu Toggle ====================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', function () {
    this.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ==================== Navbar Scroll Effect ====================
var navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ==================== Active Nav Link on Scroll ====================
var sections = document.querySelectorAll('section');
var navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function () {
    var current = '';
    sections.forEach(function (section) {
        var sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(function (item) {
        item.classList.remove('active');
        if (item.getAttribute('href') === '#' + current) {
            item.classList.add('active');
        }
    });
});

// ==================== Skill Bar Animation ====================
var skillBars = document.querySelectorAll('.skill-progress');
var skillsSection = document.getElementById('skills');
var skillsAnimated = false;

function animateSkills() {
    if (skillsAnimated) return;

    var sectionPos = skillsSection.getBoundingClientRect().top;
    var screenPos = window.innerHeight / 1.3;

    if (sectionPos < screenPos) {
        skillBars.forEach(function (bar) {
            var width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
        });
        skillsAnimated = true;
    }
}

window.addEventListener('scroll', animateSkills);

// ==================== Portfolio Filter ====================
var filterBtns = document.querySelectorAll('.filter-btn');
var portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        var filter = btn.getAttribute('data-filter');

        portfolioItems.forEach(function (item) {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// ==================== Gallery Lightbox ====================
var galleryItems = document.querySelectorAll('.gallery-item img');
var lightbox = document.getElementById('lightbox');
var lightboxImg = document.getElementById('lightboxImg');
var lightboxClose = document.getElementById('lightboxClose');
var lightboxPrev = document.getElementById('lightboxPrev');
var lightboxNext = document.getElementById('lightboxNext');
var currentImageIndex = 0;

var galleryImages = [];
galleryItems.forEach(function (img) {
    galleryImages.push(img.src);
});

galleryItems.forEach(function (img, index) {
    img.addEventListener('click', function () {
        currentImageIndex = index;
        lightboxImg.src = galleryImages[currentImageIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

lightboxPrev.addEventListener('click', function () {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex];
});

lightboxNext.addEventListener('click', function () {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex];
});

document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
});

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// ==================== Scroll Fade-In Animation ====================
var fadeElements = document.querySelectorAll('.skill-card, .portfolio-item, .gallery-item, .contact-item');

fadeElements.forEach(function (el) {
    el.classList.add('fade-in');
});

function handleScrollAnimation() {
    fadeElements.forEach(function (el) {
        var pos = el.getBoundingClientRect().top;
        var screenPos = window.innerHeight / 1.15;
        if (pos < screenPos) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', handleScrollAnimation);
window.addEventListener('load', handleScrollAnimation);

// ==================== Contact Form ====================
var contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var subject = document.getElementById('subject').value;
    var message = document.getElementById('message').value;

    if (name && email && subject && message) {
        var mailtoLink = 'mailto:brodaillah@gmail.com'
            + '?subject=' + encodeURIComponent(subject)
            + '&body=' + encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message);
        window.location.href = mailtoLink;
    }
});

// ==================== Typing Effect for Hero Title ====================
var heroTitle = document.querySelector('.hero-title');
var titles = ['Web Developer & Designer', 'Frontend Developer', 'Creative Thinker', 'Problem Solver'];
var titleIndex = 0;
var charIndex = 0;
var isDeleting = false;

function typeEffect() {
    var currentTitle = titles[titleIndex];

    if (isDeleting) {
        heroTitle.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
    } else {
        heroTitle.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
    }

    var typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentTitle.length) {
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        typingSpeed = 500;
    }

    setTimeout(typeEffect, typingSpeed);
}

setTimeout(typeEffect, 1500);

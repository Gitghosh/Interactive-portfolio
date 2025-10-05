
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin);


const navbar = document.getElementById('navbar');
const themeToggle = document.getElementById('themeToggle');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const contactForm = document.getElementById('contactForm');


document.addEventListener('DOMContentLoaded', () => {
    initializeLucide();
    initializeTheme();
    createStarField();
    setupEventListeners();
    setupAnimations();
});


function initializeLucide() {
    lucide.createIcons();
}


function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.body.classList.add('dark');
    }
}

function toggleTheme() {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    
    gsap.to(document.body, {
        duration: 0.3,
        ease: "power2.inOut"
    });
}


function createStarField() {
    const starField = document.getElementById('starField');
    const numStars = 100;

    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 3 + 1;

        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        
        star.style.animationDelay = `${Math.random() * 3}s`;

        starField.appendChild(star);
    }

    
    gsap.to('.star', {
        opacity: 0.8,
        scale: 1.2,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        stagger: {
            amount: 3,
            from: "random"
        }
    });
}


function setupEventListeners() {
    
    themeToggle.addEventListener('click', toggleTheme);

    
    mobileMenuToggle.addEventListener('click', () => {
        const isActive = mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');

        
        if (isActive) {
            gsap.from('.nav-link', {
                duration: 0.3,
                y: 20,
                opacity: 0,
                stagger: 0.1,
                ease: "power2.out"
            });
        }
    });

    
    document.querySelectorAll('.nav-link, .cta-button').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    if (gsap.plugins.ScrollToPlugin) {
                        gsap.to(window, {
                            duration: 1,
                            scrollTo: { y: target, offsetY: 80 },
                            ease: "power2.inOut"
                        });
                    } else {
                        
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }

                    
                    navMenu.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                }
            }
        });
    });


    
    contactForm.addEventListener('submit', handleFormSubmit);

    
    
    setupFormAnimations();

    
    document.getElementById('viewWorkBtn').addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector('#projects');
        if (target) {
            if (gsap.plugins.ScrollToPlugin) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: { y: target, offsetY: 80 },
                    ease: "power2.inOut"
                });
            } else {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
}


function handleScroll() {
    const scrolled = window.pageYOffset > 50;

    if (scrolled) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    

    
    updateActiveNavLink();
}


function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}


function setupAnimations() {
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        return; 
    }

    
    setupHeroAnimations();

    
    setupScrollAnimations();

    
    setupSkillAnimations();

    
    setupProjectAnimations();
}

function setupHeroAnimations() {
    const heroTimeline = gsap.timeline();

    
    const heroName = document.getElementById('heroName');
    const nameText = heroName.textContent;
    heroName.innerHTML = nameText.split('').map(char =>
        char === ' ' ? ' ' : `<span>${char}</span>`
    ).join('');


    
    heroTimeline
        .from('#heroName span', {
            duration: 0.5,
            y: 100,
            opacity: 0,
            stagger: 0.05,
            ease: "back.out(1.7)"
        })
        .from('#heroTagline', {
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: "power2.out"
        }, "-=0.3")
        .from('.hero-description', {
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: "power2.out"
        }, "-=0.4")
        .from('.social-icon', {
            duration: 0.6,
            y: 30,
            opacity: 0,
            stagger: 0.1,
            ease: "back.out(1.7)"
        }, "-=0.4")
        .from('.cta-button', {
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: "back.out(1.7)"
        }, "-=0.3")
        .from('.scroll-indicator', {
            duration: 0.8,
            opacity: 0,
            ease: "power2.out"
        }, "-=0.2");
}


function setupScrollAnimations() {
    
    gsap.utils.toArray('[data-animate]').forEach(element => {
        const direction = element.getAttribute('data-animate');
        let fromProps = { opacity: 0, filter: 'blur(10px)' };

        switch (direction) {
            case 'left':
                fromProps.x = -100;
                break;
            case 'right':
                fromProps.x = 100;
                break;
            case 'up':
                fromProps.y = 100;
                break;
            case 'down':
                fromProps.y = -100;
                break;
            default:
                fromProps.y = 50;
        }

        gsap.fromTo(element, fromProps, {
            opacity: 1,
            x: 0,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: element,
                start: "top 80%",
                end: "top 20%",
                toggleActions: "play none none reverse"
            }
        });
    });

    
    gsap.utils.toArray('[data-animate="skill"]').forEach((element, index) => {
        gsap.fromTo(element, {
            opacity: 0,
            y: 50,
            filter: 'blur(10px)'
        }, {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.6,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: element,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    });

    
    gsap.utils.toArray('.project-card').forEach((element, index) => {
        const isEven = index % 2 === 0;
        const direction = isEven ? -100 : 100;

        gsap.fromTo(element, {
            opacity: 0,
            x: direction,
            filter: 'blur(10px)'
        }, {
            opacity: 1,
            x: 0,
            filter: 'blur(0px)',
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: element,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    });

    
    gsap.to('.image-border', {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "none"
    });
}


function setupSkillAnimations() {
    document.querySelectorAll('.skill-card').forEach(card => {
        const icon = card.querySelector('.skill-icon');

        card.addEventListener('mouseenter', () => {
            gsap.to(card, { duration: 0.3, y: -10, ease: "power2.out" });
            gsap.to(icon, { duration: 0.3, rotation: 5, ease: "power2.out" });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, { duration: 0.3, y: 0, ease: "power2.out" });
            gsap.to(icon, { duration: 0.3, rotation: 0, ease: "power2.out" });
        });
    });
}


function setupProjectAnimations() {
    document.querySelectorAll('.project-image').forEach(image => {
        image.addEventListener('mouseenter', () => {
            gsap.to(image, { duration: 0.3, scale: 1.02, ease: "power2.out" });
        });

        image.addEventListener('mouseleave', () => {
            gsap.to(image, { duration: 0.3, scale: 1, ease: "power2.out" });
        });
    });

   
    document.querySelectorAll('.tech-tag').forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            gsap.to(tag, { duration: 0.2, scale: 1.05, ease: "power2.out" });
        });

        tag.addEventListener('mouseleave', () => {
            gsap.to(tag, { duration: 0.2, scale: 1, ease: "power2.out" });
        });
    });
}


function setupFormAnimations() {
    const formGroups = document.querySelectorAll('.form-group');

    formGroups.forEach(group => {
        const input = group.querySelector('input, textarea');
        const label = group.querySelector('label');

        if (!input || !label) return;

        input.addEventListener('focus', () => {
            gsap.to(label, {
                duration: 0.3,
                y: -32,
                scale: 0.85,
                color: 'var(--primary)',
                ease: "power2.out"
            });
        });

        input.addEventListener('blur', () => {
            if (!input.value) {
                gsap.to(label, {
                    duration: 0.3,
                    y: 0,
                    scale: 1,
                    color: 'var(--muted-foreground)',
                    ease: "power2.out"
                });
            }
        });

        
        if (input.value) {
            gsap.set(label, {
                y: -32,
                scale: 0.85,
                color: 'var(--primary)'
            });
        }
    });
}


function handleFormSubmit(e) {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;

    
    submitBtn.innerHTML = '<span>Sending...</span>';
    submitBtn.disabled = true;

    
    setTimeout(() => {
        
        gsap.to(contactForm, {
            duration: 0.5,
            scale: 0.95,
            yoyo: true,
            repeat: 1,
            ease: "power2.inOut"
        });

        
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        
        document.querySelectorAll('.form-group label').forEach(label => {
            gsap.to(label, {
                duration: 0.3,
                y: 0,
                scale: 1,
                color: 'var(--muted-foreground)',
                ease: "power2.out"
            });
        });

        
        console.log('Form submitted:', data);

    }, 2000);
}



document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.social-icon, .social-link').forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            gsap.to(icon, {
                duration: 0.3,
                scale: 1.1,
                rotation: 5,
                ease: "back.out(1.7)"
            });
        });

        icon.addEventListener('mouseleave', () => {
            gsap.to(icon, {
                duration: 0.3,
                scale: 1,
                rotation: 0,
                ease: "back.out(1.7)"
            });
        });
    });

    document.querySelectorAll('.cta-button, .project-btn, .view-more-btn, .submit-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, { duration: 0.3, scale: 1.05, ease: "power2.out" });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { duration: 0.3, scale: 1, ease: "power2.out" });
        });
    });

    
    document.querySelectorAll('.contact-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item, { duration: 0.3, x: 10, ease: "power2.out" });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(item, { duration: 0.3, x: 0, ease: "power2.out" });
        });
    });
});


gsap.to('.hero-blob-1', {
    y: -50,
    scrollTrigger: {
        trigger: '.hero',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
    }
});

gsap.to('.hero-blob-2', {
    y: 50,
    scrollTrigger: {
        trigger: '.hero',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
    }
});


gsap.fromTo('#heroTagline', {
    clipPath: 'inset(0 100% 0 0)'
}, {
    clipPath: 'inset(0 0% 0 0)',
    duration: 1.5,
    delay: 1,
    ease: "power2.out"
});


ScrollTrigger.refresh();
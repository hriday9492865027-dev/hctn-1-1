/**
 * Demon Slayer Hackathon - Script Initialization
 * Logical Sections:
 * 1. Library Initializations (AOS, Particles.js)
 * 2. Event Listeners
 * 3. Custom Functions
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. AOS (Animate On Scroll) Initialization
       ========================================== */
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true, // Animations happen once
        mirror: false
    });

    /* ==========================================
       2. Particles.js Initialization
       ========================================== */
    // Configuring "Fire Embers" effect
    particlesJS('particles-js', {
        "particles": {
            "number": {
                "value": 80,
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": ["#FF4500", "#FF0000", "#FBBF24"] // Orange-red, Red, Flame Yellow
            },
            "shape": {
                "type": "circle"
            },
            "opacity": {
                "value": 0.6,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 1,
                    "opacity_min": 0.1,
                    "sync": false
                }
            },
            "size": {
                "value": 4,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 2,
                    "size_min": 0.3,
                    "sync": false
                }
            },
            "line_linked": {
                "enable": false
            },
            "move": {
                "enable": true,
                "speed": 2,
                "direction": "top", // Drift upwards
                "random": true,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
                "attract": {
                    "enable": false,
                    "rotateX": 600,
                    "rotateY": 1200
                }
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "bubble"
                },
                "onclick": {
                    "enable": true,
                    "mode": "repulse"
                },
                "resize": true
            },
            "modes": {
                "bubble": {
                    "distance": 200,
                    "size": 6,
                    "duration": 2,
                    "opacity": 1,
                    "speed": 3
                },
                "repulse": {
                    "distance": 200,
                    "duration": 0.4
                }
            }
        },
        "retina_detect": true
    });

    /* ==========================================
       3. Navbar Scroll Effect
       ========================================== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================
       4. Form Submission Handling (UX)
       ========================================== */
    const registrationForm = document.querySelector('.registration-form');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', (e) => {
            // Formspree handles the POST to their endpoint
            // We just add a small visual feedback if needed
            console.log('Slayer registered! Transmitting via Kasugai Crow...');
            
            // Note: If you want to prevent actual submission for testing, uncomment e.preventDefault()
            // e.preventDefault();
            // alert('Registration received! Wait for your Kasugai Crow.');
        });
    }

    /* ==========================================
       5. Smooth Scrolling Fallback
       ========================================== */
    // CSS already handles this with scroll-behavior: smooth, 
    // but we can ensure internal links work perfectly.
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});

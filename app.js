// Initialize EmailJS
(function() {
    emailjs.init("YOUR_USER_ID"); // Replace with your EmailJS user ID
})();

// Typing animation for hero tagline with Kunal's phrases
// const typingText = document.getElementById('typing-text');
// const phrases = [
//     "Artist Manager",
//     "Content Strategist",
//     "Podcast Producer", 
//     "Show Producer"
// ];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 100;
let typingTimeout;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingDelay = 50;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingDelay = 100;
    }
    
    if (!isDeleting && charIndex === currentPhrase.length) {
        typingDelay = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingDelay = 500;
    }
    
    // Clear previous timeout and set new one
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(typeEffect, typingDelay);
}

// Start typing animation when page loads
document.addEventListener('DOMContentLoaded', function() {
    if (typingText) {
        typeEffect();
    }
});

// Mobile navigation toggle - Fixed implementation
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
});

// Close mobile menu when clicking on a link - Fixed
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
});

// Smooth scrolling for navigation links - Fixed implementation
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu after navigation
                const hamburger = document.getElementById('hamburger');
                const navMenu = document.getElementById('nav-menu');
                if (hamburger && navMenu) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            }
        });
    });
});

// Animated counter for statistics
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 20);
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate timeline items
            if (entry.target.classList.contains('timeline-item')) {
                entry.target.classList.add('animate');
            }
            
            // Animate statistics counters
            if (entry.target.classList.contains('stats-container')) {
                const counters = entry.target.querySelectorAll('.stat-number');
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    if (!counter.dataset.animated) {
                        counter.dataset.animated = 'true';
                        animateCounter(counter, target);
                    }
                });
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe timeline items and stats container
document.addEventListener('DOMContentLoaded', function() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const statsContainer = document.querySelector('.stats-container');
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
    
    if (statsContainer) {
        observer.observe(statsContainer);
    }
});

// Gallery auto-scroll functionality - Fixed implementation
function initGalleryScroll() {
    const galleryTrack = document.getElementById('gallery-track');
    if (!galleryTrack) return;

    // Clone gallery items for seamless loop
    const galleryItems = Array.from(galleryTrack.children);
    
    // Double the content for seamless scrolling
    galleryItems.forEach(item => {
        const clone = item.cloneNode(true);
        galleryTrack.appendChild(clone);
    });

    // Pause animation on hover
    const galleryContainer = document.querySelector('.gallery-scroll');
    if (galleryContainer) {
        galleryContainer.addEventListener('mouseenter', function() {
            galleryTrack.style.animationPlayState = 'paused';
        });

        galleryContainer.addEventListener('mouseleave', function() {
            galleryTrack.style.animationPlayState = 'running';
        });
    }

    // Make gallery items clickable
    // document.querySelectorAll('.gallery-item').forEach((item, index) => {
    //     item.addEventListener('click', function() {
    //         const overlay = this.querySelector('.gallery-overlay');
    //         if (overlay) {
    //             alert(`Opening Khushaal's viral content: ${overlay.textContent}`);
    //         }
    //     });
        
    //     // Add cursor pointer
    //     item.style.cursor = 'pointer';
    // });
}

// Initialize gallery scroll when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Delay initialization to ensure elements are rendered
    setTimeout(initGalleryScroll, 100);
});

// Contact form handling with EmailJS
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Validate form
            if (!name || !email || !message) {
                showFormStatus('Please fill in all fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showFormStatus('Please enter a valid email address.', 'error');
                return;
            }
            
            // Show loading state
            const submitButton = contactForm.querySelector('.send-button');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Simulate email sending (replace with actual EmailJS implementation)
            setTimeout(() => {
                showFormStatus('Thank you! Your message has been sent successfully. Kunal will get back to you soon!', 'success');
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }
});

// Form validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show form status message
function showFormStatus(message, type) {
    const formStatus = document.getElementById('form-status');
    if (formStatus) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
        formStatus.style.display = 'block';
        
        // Hide status after 5 seconds
        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    }
}

// Instagram posts click functionality - Fixed implementation
document.addEventListener('DOMContentLoaded', function() {
    const instagramPosts = document.querySelectorAll('.instagram-post');
    
    instagramPosts.forEach((post, index) => {
        post.addEventListener('click', function() {
            // // Open Khushaal's Instagram profile in new tab
            // window.open('https://instagram.com/khushaal_pawaar', '_blank');
        });
        
        // Add visual feedback
        post.style.cursor = 'pointer';
        post.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(0.95)';
        });
        post.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Play button functionality for podcasts - Fixed implementation
document.addEventListener('DOMContentLoaded', function() {
    const playButtons = document.querySelectorAll('.play-button');
    
    playButtons.forEach(button => {
        button.addEventListener('click', function() {
            const podcastCard = this.closest('.podcast-card');
            const podcastTitle = podcastCard.querySelector('h3').textContent;
            
            // Toggle play/pause state
            const icon = this.querySelector('i');
            const isPlaying = icon.classList.contains('fa-pause');
            
            if (isPlaying) {
                // Switch to play state
                icon.classList.remove('fa-pause');
                icon.classList.add('fa-play');
                this.innerHTML = '<i class="fas fa-play"></i> Listen';
                alert(`Paused: ${podcastTitle}`);
            } else {
                // Switch to pause state
                icon.classList.remove('fa-play');
                icon.classList.add('fa-pause');
                this.innerHTML = '<i class="fas fa-pause"></i> Pause';
                alert(`Now Playing: ${podcastTitle}\n\nProduced by Kunal Prajapati - Award-winning podcast producer with multiple Golden Mic and IWM Buzz Awards.\n\nNote: In a real implementation, this would connect to Spotify/Apple Podcasts API.`);
            }
        });
    });
});

// Add hover effects to brand items - Enhanced with Kunal's actual brands
document.addEventListener('DOMContentLoaded', function() {
    const brandItems = document.querySelectorAll('.brand-item');
    
    brandItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) rotate(1deg)';
            this.style.boxShadow = '0 15px 35px rgba(255, 102, 0, 0.3)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0deg)';
            this.style.boxShadow = '';
        });
        
        // Add click functionality for Kunal's brand collaborations
        item.addEventListener('click', function() {
            const brandName = this.textContent;
            alert(`Brand Collaboration: ${brandName}\n\nManaged successful campaigns for Khushaal Pawaar, achieving millions of views and engagement. Contact Kunal for similar brand partnerships.`);
        });
        
        item.style.cursor = 'pointer';
    });
});

// Enhanced collaboration cards functionality - Updated for Kunal's collaborators
document.addEventListener('DOMContentLoaded', function() {
    const collaborationCards = document.querySelectorAll('.collaboration-card');
    
    collaborationCards.forEach(card => {
        const socialLink = card.querySelector('.social-link');
        const collaboratorName = card.querySelector('h3').textContent;
        
        // Add click to view collaboration details
        card.addEventListener('click', function(e) {
            if (e.target !== socialLink) {
                let message = `Professional Collaboration: ${collaboratorName}\n\n`;
                
                if (collaboratorName === 'RJ Malishka') {
                    message += 'Worked together at Red FM Mumbai on various radio shows and projects. Gained valuable experience in content creation and show production.';
                } else if (collaboratorName === 'RJ Mantra') {
                    message += 'Collaborated on multiple award-winning podcasts at Mantramugdh Production. Created engaging audio content that won prestigious awards.';
                } else if (collaboratorName === 'Khushaal Pawaar') {
                    message += 'Currently managing as Artist Manager and Content Strategist. Achieved 987K+ followers, millions of views, and the Best Comedy Influencer Award.';
                }
                
                alert(message);
            }
        });
        
        card.style.cursor = 'pointer';
        
        // Enhanced social link functionality
        if (socialLink) {
            socialLink.addEventListener('click', function(e) {
                e.stopPropagation();
                let platform = 'Profile';
                if (this.querySelector('i').classList.contains('fa-instagram')) {
                    platform = 'Instagram';
                } else if (this.querySelector('i').classList.contains('fa-microphone')) {
                    platform = 'Radio Shows';
                } else if (this.querySelector('i').classList.contains('fa-podcast')) {
                    platform = 'Podcasts';
                }
                alert(`View ${collaboratorName}'s ${platform}`);
            });
        }
    });
});

// Performance optimization: Throttle scroll events
function throttle(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Navbar background and active navigation on scroll
const throttledScroll = throttle(function() {
    // Navbar background change
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(13, 13, 13, 0.98)';
        } else {
            navbar.style.background = 'rgba(13, 13, 13, 0.95)';
        }
    }
    
    // Active navigation
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}, 100);

window.addEventListener('scroll', throttledScroll);

// Add CSS for active nav link and hamburger animation
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        .nav-link.active {
            color: #FF6600 !important;
        }
        .nav-link.active::after {
            width: 100% !important;
        }
        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    `;
    document.head.appendChild(style);
});

// Enhanced social media icons functionality - Updated for Kunal's contacts
document.addEventListener('DOMContentLoaded', function() {
    const socialIcons = document.querySelectorAll('.social-icon');
    
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            
            const platform = this.querySelector('span').textContent;
            const href = this.getAttribute('href');
            
            if (href.includes('mailto:')) {
                alert(`Opening email client to contact Kunal Prajapati at: imkrunaalprajapati@gmail.com`);
                window.location.href = href;
            } else if (href.includes('instagram.com/imkrunaal')) {
                alert(`Opening Kunal's personal Instagram (@imkrunaal) - 13K+ followers built from scratch!`);
                window.open(href, '_blank');
            } else if (platform === 'LinkedIn Profile') {
                alert(`Opening Kunal's LinkedIn profile for professional networking`);
                window.open(href, '_blank');
            } else {
                alert(`Opening ${platform} in new tab`);
                window.open(href, '_blank');
            }
        });
    });
});

// Special functionality for Khushaal Pawaar's managed content showcase
// document.addEventListener('DOMContentLoaded', function() {
//     // Add click functionality to gallery items showing Khushaal's viral content
//     const galleryItems = document.querySelectorAll('.gallery-item');
//     galleryItems.forEach(item => {
//         item.addEventListener('click', function() {
//             const overlay = this.querySelector('.gallery-overlay');
//             if (overlay) {
//                 const contentTitle = overlay.textContent;
//                 let message = `🎬 Khushaal Pawaar's Viral Content\n\n${contentTitle}\n\n`;
                
//                 if (contentTitle.includes('Life is Beautiful - 48M Views')) {
//                     message += 'The most viral content managed by Kunal, achieving 48 million views and massive audience engagement.';
//                 } else if (contentTitle.includes('Chhoti Khushiyan - 13.2M Views')) {
//                     message += 'Heartwarming content series that resonated with millions, showcasing Kunal\'s content strategy expertise.';
//                 } else if (contentTitle.includes('Secret Santa - 12.5M Views')) {
//                     message += 'Festive content that went viral, demonstrating perfect timing and audience understanding.';
//                 } else if (contentTitle.includes('Mumbaikar - 11.4M Views')) {
//                     message += 'Local Mumbai-centric content that struck a chord with the regional audience.';
//                 } else if (contentTitle.includes('Kab Aaye Tum - 10.5M Views')) {
//                     message += 'Relatable relationship content that achieved massive organic reach.';
//                 }
                
//                 message += '\n\nManaged and strategized by Kunal Prajapati - Award-winning Content Strategist.';
//                 alert(message);
//             }
//         });
//     });
// });

// Add special functionality for contact information display
document.addEventListener('DOMContentLoaded', function() {
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach(item => {
        item.addEventListener('click', function() {
            const text = this.querySelector('span').textContent;
            
            if (text.includes('+91')) {
                alert(`📞 Call Kunal Prajapati\n\nPhone: ${text}\n\nBest time to call: 10 AM - 7 PM IST\nBased in Mumbai, India`);
            } else if (text.includes('@gmail.com')) {
                alert(`📧 Email Kunal Prajapati\n\nEmail: ${text}\n\nFor business inquiries, brand collaborations, and content strategy consultations.`);
            } else if (text.includes('Mumbai')) {
                alert(`📍 Location: ${text}\n\nKunal is based in Mumbai, the entertainment capital of India, perfect for media and content industry collaborations.`);
            }
        });
        
        item.style.cursor = 'pointer';
        item.style.transition = 'color 0.3s ease';
        
        item.addEventListener('mouseenter', function() {
            this.style.color = '#FF6600';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.color = '#AAAAAA';
        });
    });
});

// Initialize all interactive functionality
document.addEventListener('DOMContentLoaded', function() {
    // Add visual feedback to all clickable elements
    const clickableElements = [
        '.gallery-item',
        '.instagram-post', 
        '.collaboration-card',
        '.brand-item',
        '.podcast-card'
    ];
    
    clickableElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.style.cursor = 'pointer';
            element.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        });
    });

    console.log('Kunal Prajapati\'s Portfolio initialized successfully! 🎉');
    
    // Console welcome message for Kunal Prajapati
    console.log(`
🎨 Welcome to Kunal Prajapati's Portfolio
📧 Built with HTML, CSS, JavaScript & EmailJS
🎯 Artist Manager | Content Strategist | Podcast Producer

🏆 Achievements:
- Managing Khushaal Pawaar (987K+ followers)
- Best Comedy Influencer Award winner (managed artist)
- Multiple Golden Mic & IWM Buzz Award winner
- 25+ Brand collaborations

📞 For collaboration inquiries: +91 8424869015
📧 Email: imkrunaalprajapati@gmail.com
📱 Instagram: @imkrunaal
    `);
});
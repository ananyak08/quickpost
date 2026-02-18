// Enhanced interactivity for the QuickPost landing page

document.addEventListener('DOMContentLoaded', function() {
    // Phone input formatting
    const phoneInput = document.getElementById('phone-input');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value.length <= 3) {
                    value = `(${value}`;
                } else if (value.length <= 6) {
                    value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
                } else {
                    value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
                }
            }
            e.target.value = value;
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Primary CTA buttons
    const ctaButtons = document.querySelectorAll('.primary-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent.includes('Start')) {
                // Simulate signup flow
                alert('🎉 In a real app, this would start your free trial!\n\nYou\'d receive a text at the number you entered with instructions to send your first post.');
            } else if (this.textContent.includes('Text Me')) {
                // Simulate sending phone number
                alert('📱 In a real app, we\'d text you:\n\n"Hi! This is QuickPost. Try us out by texting anything you want to share. We\'ll format it for Instagram, Facebook, and Twitter in seconds!"');
            } else if (this.textContent.includes('Free Trial') || this.textContent.includes('Start Now')) {
                // Pricing CTA
                alert('💳 In a real app, this would start your 14-day free trial!\n\nNo credit card needed. Just your phone number.');
            }
        });
    });

    // Secondary button actions
    const secondaryButtons = document.querySelectorAll('.secondary-button');
    secondaryButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('📋 In a real app, this would start your free trial!\n\nWe\'d send you a text to verify your number, then you\'d be ready to post.');
        });
    });

    // Add fade-in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for fade-in effect
    document.querySelectorAll('.step, .testimonial, .pricing-card, .use-case, .faq-item, .example-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Demo animation for phone mockup
    setInterval(function() {
        const messages = document.querySelectorAll('.message');
        messages.forEach(msg => {
            msg.style.animation = 'pulse 2s ease-in-out';
            setTimeout(() => {
                msg.style.animation = '';
            }, 2000);
        });
    }, 8000);

    // Animate social proof numbers
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const targetText = stat.textContent;
        const isNumber = !isNaN(targetText.replace(',', ''));
        
        if (isNumber) {
            const target = parseInt(targetText.replace(',', ''));
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = targetText; // Use original formatting
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current).toLocaleString();
                }
            }, 30);
        }
    });

    // Interactive FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.addEventListener('click', function() {
            this.style.background = this.style.background === 'rgb(245, 243, 255)' ? '#f9fafb' : '#f5f3ff';
            setTimeout(() => {
                this.style.background = '#f9fafb';
            }, 300);
        });
    });

    // Highlight pricing card on hover
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.borderColor = '#6366f1';
                this.style.transform = 'translateY(-5px)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.borderColor = '#e5e5e5';
                this.style.transform = 'translateY(0)';
            }
        });
    });

    // Interactive example cards
    document.querySelectorAll('.example-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Table row highlighting
    document.querySelectorAll('tbody tr').forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.background = '#f5f3ff';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.background = '';
        });
    });

    // Add active state to navigation
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.color = '#666';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = '#6366f1';
                link.style.fontWeight = '700';
            } else {
                link.style.fontWeight = '500';
            }
        });
    });

    // Add tooltip functionality for feature comparison
    document.querySelectorAll('table td').forEach(cell => {
        if (cell.textContent.trim() === '✓' || cell.textContent.includes('✓')) {
            cell.title = 'Included';
        } else if (cell.textContent.trim() === '✗') {
            cell.title = 'Not included';
        }
    });

    // Testimonial carousel effect (optional)
    let testimonialIndex = 0;
    const testimonials = document.querySelectorAll('.testimonial');
    
    function cycleTestimonials() {
        testimonials.forEach((testimonial, index) => {
            if (index === testimonialIndex) {
                testimonial.style.transform = 'scale(1.05)';
                testimonial.style.background = 'rgba(255,255,255,0.15)';
            } else {
                testimonial.style.transform = 'scale(1)';
                testimonial.style.background = 'rgba(255,255,255,0.1)';
            }
        });
        
        testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    }
    
    // Cycle testimonials every 4 seconds
    setInterval(cycleTestimonials, 4000);

    // Add loading state to buttons
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function() {
            const originalText = this.textContent;
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
            }, 2000);
        });
    });

    // Console easter egg
    console.log('%c🚀 QuickPost', 'font-size: 20px; font-weight: bold; color: #6366f1;');
    console.log('%cLike what you see? We\'re hiring!', 'font-size: 14px; color: #666;');
    console.log('%cEmail: careers@quickpost.com', 'font-size: 12px; color: #999;');
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Press 'D' for demo
    if (e.key === 'd' || e.key === 'D') {
        const demo = document.getElementById('demo');
        if (demo) {
            demo.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // Press 'P' for pricing
    if (e.key === 'p' || e.key === 'P') {
        const pricing = document.getElementById('pricing');
        if (pricing) {
            pricing.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

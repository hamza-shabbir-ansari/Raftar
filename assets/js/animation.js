document.addEventListener('DOMContentLoaded', () => {
    // Register ScrollTrigger Plugin if GSAP and ScrollTrigger are loaded
    if (typeof gsap !== 'undefined') {
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }

        // ==========================================
        // INDEX.HTML (HOME) ANIMATIONS
        // ==========================================
        
        // 1. Spotlight Image Block Entrance
        if (document.querySelector('.spotlight-image-block')) {
            gsap.fromTo(".spotlight-image-block",
                { opacity: 0, y: 120 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.4,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".about-spotlight",
                        start: "top 78%",
                        toggleActions: "play none none none"
                    }
                }
            );
        }

        // 2. Spotlight Text Block Entrance
        if (document.querySelector('.spotlight-text')) {
            gsap.fromTo(".spotlight-text",
                { opacity: 0, x: -70 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1.2,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: ".about-spotlight",
                        start: "top 78%",
                        toggleActions: "play none none none"
                    }
                }
            );
        }

        // 3. Global Mouse Follower Glow (Index)
        const indexGlow = document.querySelector('.index-glow-follower');
        if (indexGlow) {
            if (window.innerWidth > 768) {
                window.addEventListener('mousemove', (e) => {
                    gsap.to(indexGlow, { opacity: 1, duration: 0.3 });
                    gsap.to(indexGlow, {
                        left: e.pageX,
                        top: e.pageY,
                        duration: 0.25,
                        ease: "power2.out"
                    });
                });

                document.addEventListener('mouseleave', () => {
                    gsap.to(indexGlow, { opacity: 0, duration: 0.3 });
                });
            }
        }

        // ==========================================
        // ABOUT.HTML ANIMATIONS
        // ==========================================

        // 1. HUD Card scroll entrance animation
        const hudCards = gsap.utils.toArray('.hud-card');
        if (hudCards.length > 0) {
            hudCards.forEach((card) => {
                const isLeft = card.classList.contains('card-left-1') || 
                               card.classList.contains('card-left-3') || 
                               card.classList.contains('card-left-5');

                gsap.fromTo(card, 
                    { 
                        opacity: 0, 
                        x: isLeft ? -85 : 85, 
                        scale: 0.95
                    },
                    {
                        opacity: 1, 
                        x: 0, 
                        scale: 1,
                        duration: 0.85,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 88%", 
                            end: "bottom 12%", 
                            toggleActions: "play reverse play reverse", 
                        }
                    }
                );
            });
        }

        // 2. Central sticky train fade-in entrance
        if (document.querySelector('.sticky-train-container')) {
            gsap.fromTo(".sticky-train-container",
                { opacity: 0 },
                {
                    opacity: 1,
                    scrollTrigger: {
                        trigger: ".showcase-grid",
                        start: "top 80%",
                        end: "top 40%",
                        scrub: true
                    }
                }
            );
        }

        // 3. Slow translation for levitating train on scroll
        if (document.querySelector('.levitating-train')) {
            gsap.fromTo(".levitating-train",
                { y: 280 },
                {
                    y: -280,
                    ease: "none",
                    scrollTrigger: {
                        trigger: ".showcase-grid",
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1.2
                    }
                }
            );
        }

        // 4. About page mouse glow follower
        const aboutMain = document.querySelector('.timetables-main');
        const aboutGlow = document.querySelector('.about-glow-follower');
        if (aboutMain && aboutGlow) {
            if (window.innerWidth > 768) {
                aboutMain.addEventListener('mouseenter', () => {
                    gsap.to(aboutGlow, { opacity: 1, duration: 0.3 });
                });
                aboutMain.addEventListener('mouseleave', () => {
                    gsap.to(aboutGlow, { opacity: 0, duration: 0.3 });
                });
                aboutMain.addEventListener('mousemove', (e) => {
                    const rect = aboutMain.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    gsap.to(aboutGlow, {
                        left: x,
                        top: y,
                        duration: 0.25,
                        ease: "power2.out"
                    });
                });
            }
        }

        // ==========================================
        // CONTACT.HTML ANIMATIONS
        // ==========================================
        const contactCard = document.getElementById('contact-card-container');
        const contactGlow = document.querySelector('.contact-glow-follower');
        const contactBgTrain = contactCard ? document.querySelector('img[alt="Futuristic Train Background"]') : null;

        if (contactCard && contactBgTrain) {
            const tl = gsap.timeline();

            // 1. Slide contact card up from bottom
            tl.fromTo(contactCard, 
                { y: 150, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 1.4, ease: "power4.out", delay: 0.1 }
            );

            // 2. Smoothly glide background train in from off-screen right
            const startX = window.innerWidth > 768 ? 1300 : 100;
            tl.set(contactBgTrain, { x: startX, opacity: window.innerWidth > 768 ? 0.95 : 0 });
            tl.to(contactBgTrain,
                { x: 0, opacity: 0.95, duration: window.innerWidth > 768 ? 3.6 : 2.0, ease: "power3.out" }
            );

            // 3. Contact page mouse glow follower
            if (contactGlow && window.innerWidth > 768) {
                contactCard.addEventListener('mouseenter', () => {
                    gsap.to(contactGlow, { opacity: 1, duration: 0.3 });
                });
                contactCard.addEventListener('mouseleave', () => {
                    gsap.to(contactGlow, { opacity: 0, duration: 0.3 });
                });
                contactCard.addEventListener('mousemove', (e) => {
                    const rect = contactCard.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    gsap.to(contactGlow, {
                        left: x,
                        top: y,
                        duration: 0.25,
                        ease: "power2.out"
                    });
                });
            }
        }

        // ==========================================
        // TICKET.HTML ANIMATIONS
        // ==========================================
        const ticketCard = document.getElementById('ticket-card-container');
        const ticketGlow = document.querySelector('.ticket-glow-follower');
        const ticketBgTrain = ticketCard ? document.querySelector('img[alt="Futuristic Train Background"]') : null;

        if (ticketCard && ticketBgTrain) {
            const tl = gsap.timeline();

            // 1. Slide ticket card up from bottom
            tl.fromTo(ticketCard,
                { y: 150, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.4, ease: "power4.out", delay: 0.1 }
            );

            // 2. Smoothly glide background train in from off-screen right
            const startX = window.innerWidth > 768 ? 1300 : 100;
            tl.set(ticketBgTrain, { x: startX, opacity: window.innerWidth > 768 ? 0.95 : 0 });
            tl.to(ticketBgTrain,
                { x: 0, opacity: 0.95, duration: window.innerWidth > 768 ? 3.6 : 2.0, ease: "power3.out" }
            );

            // 3. Ticket page mouse glow follower
            if (ticketGlow && window.innerWidth > 768) {
                ticketCard.addEventListener('mouseenter', () => {
                    gsap.to(ticketGlow, { opacity: 1, duration: 0.3 });
                });
                ticketCard.addEventListener('mouseleave', () => {
                    gsap.to(ticketGlow, { opacity: 0, duration: 0.3 });
                });
                ticketCard.addEventListener('mousemove', (e) => {
                    const rect = ticketCard.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    gsap.to(ticketGlow, {
                        left: x,
                        top: y,
                        duration: 0.25,
                        ease: "power2.out"
                    });
                });
            }
        }

        // ==========================================
        // TIMETABLES.HTML ANIMATIONS
        // ==========================================
        const timetablesCard = document.getElementById('timetables-search-card');
        const timetablesGlow = document.querySelector('.timetables-glow-follower');
        const smallTrain = document.querySelector('.train-33-small-sprite');

        // 1. Search card glow follower interaction
        if (timetablesCard && timetablesGlow) {
            if (window.innerWidth > 768) {
                timetablesCard.addEventListener('mouseenter', () => {
                    gsap.to(timetablesGlow, { opacity: 1, duration: 0.3 });
                });
                timetablesCard.addEventListener('mouseleave', () => {
                    gsap.to(timetablesGlow, { opacity: 0, duration: 0.3 });
                });
                timetablesCard.addEventListener('mousemove', (e) => {
                    const rect = timetablesCard.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    gsap.to(timetablesGlow, {
                        left: x,
                        top: y,
                        duration: 0.25,
                        ease: "power2.out"
                    });
                });
            }
        }

        // 2. High-speed Train (33) Small Entrance Animation (Glides from left to right & parks directly above text)
        if (smallTrain) {
            const startX = window.innerWidth > 768 ? -1000 : -150;
            // Snaps the train to off-screen left and sets opacity to 0
            gsap.set(smallTrain, { x: startX, opacity: 0 });

            // Sequential entrance animation
            const tl = gsap.timeline();

            tl.to(smallTrain, {
                x: 0,
                opacity: 1,
                duration: window.innerWidth > 768 ? 4.2 : 2.5,
                ease: "power4.out",
                delay: 0.2
            });
        }

        // ==========================================
        // AUTH PAGES (LOGIN, SIGNUP, FORGOT PASSWORD) ANIMATIONS
        // ==========================================
        const authCard = document.getElementById('auth-card');
        const authMain = document.querySelector('.auth-main');
        
        // 1. GSAP 3D Card Tilt Interaction
        if (authCard) {
            const handleMouseMove = (e) => {
                const rect = authCard.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                const rotateX = -(y / (rect.height / 2)) * 12;
                const rotateY = (x / (rect.width / 2)) * 12;
                
                gsap.to(authCard, {
                    rotateX: rotateX,
                    rotateY: rotateY,
                    transformPerspective: 1500,
                    duration: 0.3,
                    ease: "power2.out"
                });
            };

            const handleMouseLeave = () => {
                gsap.to(authCard, {
                    rotateX: 0,
                    rotateY: 0,
                    duration: 0.5,
                    ease: "power2.out"
                });
            };

            authCard.parentElement.addEventListener('mousemove', handleMouseMove);
            authCard.parentElement.addEventListener('mouseleave', handleMouseLeave);
        }

        // 2. Mouse Glow Follower for the Full Page
        if (authMain) {
            const glowFollower = document.createElement('div');
            glowFollower.className = 'auth-glow-follower';
            glowFollower.style.position = 'absolute';
            glowFollower.style.width = '500px';
            glowFollower.style.height = '500px';
            glowFollower.style.background = 'radial-gradient(circle, rgba(12, 186, 177, 0.14) 0%, rgba(12, 186, 177, 0) 70%)';
            glowFollower.style.borderRadius = '50%';
            glowFollower.style.pointerEvents = 'none';
            glowFollower.style.transform = 'translate(-50%, -50%)';
            glowFollower.style.opacity = '0';
            glowFollower.style.zIndex = '1';
            glowFollower.style.transition = 'opacity 0.3s ease';

            authMain.appendChild(glowFollower);
            
            if (window.innerWidth > 768) {
                authMain.addEventListener('mouseenter', () => {
                    gsap.to(glowFollower, { opacity: 1, duration: 0.3 });
                });
                authMain.addEventListener('mouseleave', () => {
                    gsap.to(glowFollower, { opacity: 0, duration: 0.3 });
                });
                authMain.addEventListener('mousemove', (e) => {
                    const rect = authMain.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    gsap.to(glowFollower, {
                        left: x,
                        top: y,
                        duration: 0.35,
                        ease: "power2.out"
                    });
                });
            }
        }

        // 3. Password visibility toggles
        const setupPasswordToggle = (toggleId, inputId) => {
            const toggle = document.getElementById(toggleId);
            const input = document.getElementById(inputId);
            if (toggle && input) {
                toggle.addEventListener('click', () => {
                    if (input.type === 'password') {
                        input.type = 'text';
                        toggle.classList.remove('ph-eye');
                        toggle.classList.add('ph-eye-slash');
                    } else {
                        input.type = 'password';
                        toggle.classList.remove('ph-eye-slash');
                        toggle.classList.add('ph-eye');
                    }
                });
            }
        };

        setupPasswordToggle('pass-toggle', 'password'); // login page
        setupPasswordToggle('pass-toggle-1', 'password'); // signup page
        setupPasswordToggle('pass-toggle-2', 'confirm-password'); // signup page confirm password

        // 4. Mock login submit animation and redirect
        const loginForm = document.getElementById('login-form');
        const loginSubmitBtn = document.getElementById('login-submit');
        if (loginForm && loginSubmitBtn) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const btnText = loginSubmitBtn.querySelector('.btn-text');
                const btnLoader = loginSubmitBtn.querySelector('.btn-loader');
                
                btnText.classList.add('hidden');
                btnLoader.classList.remove('hidden');
                loginSubmitBtn.disabled = true;
                
                setTimeout(() => {
                    window.location.href = 'ticket.html';
                }, 1500);
            });
        }

        // 5. Mock signup submit animation and redirect to login
        const signupForm = document.getElementById('signup-form');
        const signupSubmitBtn = document.getElementById('signup-submit');
        if (signupForm && signupSubmitBtn) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const pwd = document.getElementById('password').value;
                const cpwd = document.getElementById('confirm-password').value;
                if (pwd !== cpwd) {
                    alert("Passwords do not match!");
                    return;
                }
                
                const btnText = signupSubmitBtn.querySelector('.btn-text');
                const btnLoader = signupSubmitBtn.querySelector('.btn-loader');
                
                btnText.classList.add('hidden');
                btnLoader.classList.remove('hidden');
                signupSubmitBtn.disabled = true;
                
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            });
        }

        // 6. Mock forgot submit animation and redirect
        const forgotForm = document.getElementById('forgot-form');
        const forgotSubmitBtn = document.getElementById('forgot-submit');
        const successMsg = document.getElementById('success-message');
        
        if (forgotForm && forgotSubmitBtn) {
            forgotForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const btnText = forgotSubmitBtn.querySelector('.btn-text');
                const btnLoader = forgotSubmitBtn.querySelector('.btn-loader');
                
                btnText.classList.add('hidden');
                btnLoader.classList.remove('hidden');
                forgotSubmitBtn.disabled = true;
                
                setTimeout(() => {
                    btnLoader.classList.add('hidden');
                    forgotForm.classList.add('hidden');
                    if (successMsg) {
                        successMsg.classList.remove('hidden');
                    }
                    
                    setTimeout(() => {
                        window.location.href = 'login.html';
                    }, 2000);
                }, 1500);
            });
        }
    }
});

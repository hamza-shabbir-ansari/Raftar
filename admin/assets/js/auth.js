// =========================================================
// RAFTAR ADMIN ACCOUNT REGISTRATION AND SIGN-IN CONTROLLER
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize admin database
    seedAdminDatabase();

    // 2. Setup event listeners
    initAuthFormSubmits();
    initPasswordToggle();
    init3DCardTilt();
    initMouseFollower();
});

// Seed default master admin credentials
function seedAdminDatabase() {
    if (!localStorage.getItem('raftar_admins')) {
        const defaultAdmins = [
            { name: 'System Admin', username: 'admin', email: 'admin@raftar.com', password: 'admin' }
        ];
        localStorage.setItem('raftar_admins', JSON.stringify(defaultAdmins));
    }
}

// 1. Switch Tabs View between Sign In and Register
function switchAuthTab(mode) {
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const formLogin = document.getElementById('form-admin-login');
    const formSignup = document.getElementById('form-admin-signup');

    if (mode === 'login') {
        tabLogin.classList.add('active');
        tabSignup.classList.remove('active');
        
        formLogin.classList.add('active-form');
        formSignup.classList.remove('active-form');
        
        gsap.fromTo(formLogin, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3 });
    } else {
        tabSignup.classList.add('active');
        tabLogin.classList.remove('active');
        
        formSignup.classList.add('active-form');
        formLogin.classList.remove('active-form');
        
        gsap.fromTo(formSignup, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3 });
    }
}

// 2. Form submission handlers
function initAuthFormSubmits() {
    const loginForm = document.getElementById('form-admin-login');
    const signupForm = document.getElementById('form-admin-signup');

    // Sign In Submission
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const userVal = document.getElementById('login-user').value.trim();
            const passVal = document.getElementById('login-pass').value;
            
            const admins = JSON.parse(localStorage.getItem('raftar_admins')) || [];
            
            // Match username or email
            const matchedAdmin = admins.find(a => 
                (a.username === userVal || a.email === userVal) && 
                a.password === passVal
            );

            if (matchedAdmin) {
                // Set Session State
                sessionStorage.setItem('raftar_admin_logged_in', 'true');
                sessionStorage.setItem('raftar_admin_username', matchedAdmin.username);
                sessionStorage.setItem('raftar_admin_name', matchedAdmin.name);
                
                // Redirect
                window.location.href = 'index.html';
            } else {
                showCustomAlert("Authentication Failed", "Invalid admin username/email or password. Please try again.", "error");
            }
        });
    }

    // Register Submission
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('signup-name').value.trim();
            const username = document.getElementById('signup-username').value.toLowerCase().trim();
            const email = document.getElementById('signup-email').value.toLowerCase().trim();
            const pass = document.getElementById('signup-pass').value;
            const confirmPass = document.getElementById('signup-confirm').value;

            if (pass !== confirmPass) {
                showCustomAlert("Validation Error", "Passwords do not match. Please verify.", "warning");
                return;
            }

            const admins = JSON.parse(localStorage.getItem('raftar_admins')) || [];
            
            // Check for duplicates
            if (admins.some(a => a.username === username)) {
                showCustomAlert("Duplicate Account", "Username is already registered.", "warning");
                return;
            }
            if (admins.some(a => a.email === email)) {
                showCustomAlert("Duplicate Account", "Email address is already registered.", "warning");
                return;
            }

            // Register
            admins.push({ name, username, email, password: pass });
            localStorage.setItem('raftar_admins', JSON.stringify(admins));
            
            showCustomAlert("Registration Complete", "Admin Account registered successfully. You can now Sign In.", "success", () => {
                // Clear and switch tab
                signupForm.reset();
                switchAuthTab('login');
            });
        });
    }
}

// 3. Password field show/hide toggle
function initPasswordToggle() {
    const toggleBtn = document.getElementById('toggle-login-pass');
    const passInput = document.getElementById('login-pass');
    
    if (toggleBtn && passInput) {
        toggleBtn.addEventListener('click', () => {
            if (passInput.type === 'password') {
                passInput.type = 'text';
                toggleBtn.className = 'ph ph-eye-slash password-toggle-btn';
            } else {
                passInput.type = 'password';
                toggleBtn.className = 'ph ph-eye password-toggle-btn';
            }
        });
    }
}

// 4. GSAP 3D Hover Tilt effect
function init3DCardTilt() {
    const card = document.getElementById('auth-card');
    if (card && window.innerWidth > 768) {
        const wrapper = card.parentElement;
        
        wrapper.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const rotateX = -(y / (rect.height / 2)) * 10;
            const rotateY = (x / (rect.width / 2)) * 10;
            
            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                transformPerspective: 1500,
                duration: 0.35,
                ease: "power2.out"
            });
        });
        
        wrapper.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.5,
                ease: "power2.out"
            });
        });
    }
}

// 5. Mouse Glow Follower for the Full Page
function initMouseFollower() {
    const authPage = document.querySelector('.admin-auth-page');
    if (authPage) {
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

        authPage.appendChild(glowFollower);
        
        if (window.innerWidth > 768) {
            authPage.addEventListener('mouseenter', () => {
                gsap.to(glowFollower, { opacity: 1, duration: 0.3 });
            });
            authPage.addEventListener('mouseleave', () => {
                gsap.to(glowFollower, { opacity: 0, duration: 0.3 });
            });
            authPage.addEventListener('mousemove', (e) => {
                const rect = authPage.getBoundingClientRect();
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
}

// Global hook for HTML tab switches
window.switchAuthTab = switchAuthTab;

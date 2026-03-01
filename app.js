/* ==========================================
   NSS FOOD RESCUE PLATFORM — SHARED APP LOGIC
   ========================================== */

// ===== STATE MANAGEMENT =====
const APP_KEYS = {
    USERS: 'nss_food_users',
    DONATIONS: 'nss_food_donations',
    CURRENT_USER: 'nss_food_current_user'
};

function getUsers() {
    return JSON.parse(localStorage.getItem(APP_KEYS.USERS) || '[]');
}

function getDonations() {
    return JSON.parse(localStorage.getItem(APP_KEYS.DONATIONS) || '[]');
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem(APP_KEYS.CURRENT_USER) || 'null');
}

function saveUsers(users) {
    localStorage.setItem(APP_KEYS.USERS, JSON.stringify(users));
}

function saveDonations(donations) {
    localStorage.setItem(APP_KEYS.DONATIONS, JSON.stringify(donations));
}

function saveCurrentUser(user) {
    if (user) {
        localStorage.setItem(APP_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
        localStorage.removeItem(APP_KEYS.CURRENT_USER);
    }
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const icons = { success: '✅', error: '❌', info: 'ℹ️' };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'toastOut 0.4s ease forwards';
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

// ===== UTILITIES =====
function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ===== NAVBAR (shared across pages) =====
function initNavbar() {
    const user = getCurrentUser();
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const badge = document.getElementById('userBadge');

    if (user && loginBtn && registerBtn && badge) {
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        badge.style.display = 'flex';
        document.getElementById('userAvatar').textContent = user.name.charAt(0).toUpperCase();
        document.getElementById('userName').textContent = user.name;
    }

    // Scroll effect for homepage
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (navbar && !navbar.classList.contains('scrolled')) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            }
        } else if (navbar && window.scrollY <= 50) {
            // Only remove scrolled if on homepage
            const isHome = window.location.pathname.endsWith('index.html') || window.location.pathname === '/';
            if (isHome) {
                navbar.classList.remove('scrolled');
            }
        }
    });
}

// ===== LOGOUT =====
function logoutUser() {
    saveCurrentUser(null);
    window.location.href = 'index.html';
}

// ===== MOBILE MENU =====
function toggleMobileMenu() {
    const links = document.getElementById('navLinks');
    if (links) links.classList.toggle('mobile-active');
}

// ===== ANIMATED COUNTERS =====
function animateCounters() {
    const counters = document.querySelectorAll('[data-target]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                animateValue(el, 0, target, 2000);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.3 });

    counters.forEach(counter => observer.observe(counter));
}

function animateValue(el, start, end, duration) {
    let startTime = null;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * eased);
        el.textContent = current.toLocaleString('en-IN');

        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            el.textContent = end.toLocaleString('en-IN') + '+';
        }
    }

    requestAnimationFrame(step);
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.step-card, .impact-card, .about-feature, .dash-stat, .admin-stat-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.1}s`;
        observer.observe(el);
    });
}

// ===== SEED SAMPLE DATA =====
function seedSampleData() {
    if (localStorage.getItem('nss_food_seeded')) return;

    const sampleUsers = [
        {
            id: 'sample_donor_1',
            name: 'Hotel Sunshine',
            phone: '9876543210',
            role: 'donor',
            address: '123, MG Road, Near Bus Stand',
            password: 'demo123',
            createdAt: new Date().toISOString()
        },
        {
            id: 'sample_donor_2',
            name: 'College Hostel Mess',
            phone: '9876543211',
            role: 'donor',
            address: 'Engineering College, Main Campus',
            password: 'demo123',
            createdAt: new Date().toISOString()
        },
        {
            id: 'sample_receiver_1',
            name: 'Shanti Old Age Home',
            phone: '9876543220',
            role: 'receiver',
            address: '45, Gandhi Nagar, City Center',
            password: 'demo123',
            createdAt: new Date().toISOString()
        }
    ];

    const now = new Date();
    const later = new Date(now.getTime() + 6 * 60 * 60 * 1000);

    const sampleDonations = [
        {
            id: 'sample_d1',
            foodName: 'Rice, Dal & Sabzi',
            foodType: 'Vegetarian',
            quantity: 60,
            expiryTime: later.toISOString(),
            pickupAddress: '123, MG Road, Near Bus Stand',
            description: 'Freshly prepared lunch. Packed in clean containers.',
            donorId: 'sample_donor_1',
            donorName: 'Hotel Sunshine',
            donorPhone: '9876543210',
            status: 'available',
            claimedBy: null, claimedByName: null, claimedByPhone: null,
            createdAt: new Date(now.getTime() - 30 * 60 * 1000).toISOString()
        },
        {
            id: 'sample_d2',
            foodName: 'Chapati & Mixed Vegetables',
            foodType: 'Vegan',
            quantity: 35,
            expiryTime: later.toISOString(),
            pickupAddress: 'Engineering College, Main Campus',
            description: 'Leftover from hostel dinner. All vegan and packed fresh.',
            donorId: 'sample_donor_2',
            donorName: 'College Hostel Mess',
            donorPhone: '9876543211',
            status: 'available',
            claimedBy: null, claimedByName: null, claimedByPhone: null,
            createdAt: new Date(now.getTime() - 15 * 60 * 1000).toISOString()
        },
        {
            id: 'sample_d3',
            foodName: 'Biryani & Raita',
            foodType: 'Non-Vegetarian',
            quantity: 40,
            expiryTime: later.toISOString(),
            pickupAddress: 'Spice Garden Restaurant, Station Road',
            description: 'Party order surplus. Chicken biryani with raita.',
            donorId: 'sample_donor_1',
            donorName: 'Hotel Sunshine',
            donorPhone: '9876543210',
            status: 'available',
            claimedBy: null, claimedByName: null, claimedByPhone: null,
            createdAt: new Date(now.getTime() - 5 * 60 * 1000).toISOString()
        }
    ];

    if (getUsers().length === 0) saveUsers(sampleUsers);
    if (getDonations().length === 0) saveDonations(sampleDonations);

    localStorage.setItem('nss_food_seeded', 'true');
}

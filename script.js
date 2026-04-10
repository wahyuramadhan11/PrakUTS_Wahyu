// ============================================
// NEWSHUB - PORTAL BERITA MODERN
// JavaScript Lengkap dengan Animasi & Fitur Premium
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 NewsHub Modern Loaded Successfully!');
    
    // Initialize semua fitur
    initLoading();
    initThemeToggle();
    initNavigation();
    initSearch();
    initNewsCards();
    initFormValidation();
    initDynamicArticles();
    initScrollAnimations();
    initParticles();
});

// ============================================
// 1. LOADING SCREEN
// ============================================
function initLoading() {
    const loading = document.getElementById('loading');
    
    // Simulate loading time
    setTimeout(() => {
        loading.classList.add('hidden');
    }, 1500);
}

// ============================================
// 2. DARK/LIGHT THEME TOGGLE
// ============================================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Animate theme change
        document.body.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ============================================
// 3. SMOOTH NAVIGATION
// ============================================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active nav
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// 4. SEARCH FUNCTIONALITY
// ============================================
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const newsCards = document.querySelectorAll('.news-card');
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        newsCards.forEach(card => {
            const title = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
            const category = card.querySelector('.card-category')?.textContent.toLowerCase() || '';
            
            if (title.includes(query) || category.includes(query)) {
                card.style.display = 'block';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    if (card.style.opacity === '0') {
                        card.style.display = 'none';
                    }
                }, 300);
            }
        });
    });
}

// ============================================
// 5. NEWS CARDS - Flexbox + Data Dinamis (Min 4 items)
// ============================================
function initNewsCards() {
    const newsData = [
        {
            id: 1,
            title: "Pemerintah Luncurkan Program Digitalisasi UMKM Nasional",
            category: "Ekonomi",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=240&fit=crop",
            date: "2024-01-20",
            author: "Dapa Manulang",
            views: 12543
        },
        {
            id: 2,
            title: "Inflasi Indonesia Terjaga di Level 2.61% Sepanjang 2024",
            category: "Ekonomi",
            image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=240&fit=crop",
            date: "2026-01-19",
            author: "Arun Al Asyi",
            views: 9876
        },
        {
            id: 3,
            title: "Startup Lokal Raih Pendanaan Seri B $25 Juta dari Silicon Valley",
            category: "Teknologi",
            image: "https://images.unsplash.com/photo-1516321310764-9f3c9619d7d7?w=400&h=240&fit=crop",
            date: "2026-01-18",
            author: "Sandy Prabowo",
            views: 23456
        },
        {
            id: 4,
            title: "Timnas Indonesia Lolos ke Semifinal Piala Asia 2024",
            category: "Olahraga",
            image: "https://cdns.klimg.com/merdeka.com/i/w/news/2014/08/17/414459/540x270/jokowi-kelelahan-usai-main-bola-di-waduk-pluit.jpg",
            date: "2026-01-17",
            author: "Agus Buntung",
            views: 45678
        },
        {
            id: 5,
            title: "Revolusi AI: Indonesia Targetkan 1 Juta Programmer AI Tahun 2025",
            category: "Teknologi",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=240&fit=crop",
            date: "2026-01-16",
            author: "Justin Bibir",
            views: 34567
        }
    ];
    
    const newsGrid = document.getElementById('newsGrid');
    
    newsData.forEach((article, index) => {
        const card = createNewsCard(article, index);
        newsGrid.appendChild(card);
    });
}

function createNewsCard(article, delay = 0) {
    const card = document.createElement('article');
    card.className = 'news-card';
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay * 0.1}s`;
    
    card.innerHTML = `
        <img src="${article.image}" alt="${article.title}" class="card-image" 
             onerror="this.src='https://via.placeholder.com/400x240/667eea/ffffff?text=NewsHub'">
        <div class="card-content">
            <span class="card-category">${article.category}</span>
            <h3 class="card-title">${article.title}</h3>
            <div class="card-meta">
                <span><i class="fas fa-user"></i> ${article.author}</span>
                <span><i class="fas fa-calendar"></i> ${formatDate(article.date)}</span>
                <span><i class="fas fa-eye"></i> ${formatNumber(article.views)}x</span>
            </div>
        </div>
    `;
    
    // Animate in
    setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
    
    // Card click effect
    card.addEventListener('click', () => {
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = 'translateY(0) scale(1)';
        }, 150);
    });
    
    return card;
}

// ============================================
// 6. FORM VALIDATION - 5 Jenis Input + HTML5 + JS
// ============================================
function initFormValidation() {
    const form = document.getElementById('articleForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateForm()) {
            showSuccessMessage();
            form.reset();
            clearErrors();
        }
    });
    
    // Real-time validation
    ['authorName', 'email', 'phone', 'title', 'category'].forEach(id => {
        document.getElementById(id).addEventListener('blur', () => validateField(id));
        document.getElementById(id).addEventListener('input', () => clearFieldError(id));
    });
}

function validateForm() {
    let isValid = true;
    
    // Clear previous errors
    clearErrors();
    
    // 1. Nama Penulis (Required + Min 2 chars)
    if (!validateField('authorName')) isValid = false;
    
    // 2. Email (Required + Valid format)
    if (!validateField('email')) isValid = false;
    
    // 3. Phone (Required + Positive number 10-13 digits)
    if (!validateField('phone')) isValid = false;
    
    // 4. Title (Required + Min 5 chars)
    if (!validateField('title')) isValid = false;
    
    // 5. Category (Required select)
    if (!validateField('category')) isValid = false;
    
    return isValid;
}

function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    const value = field.value.trim();
    let isValid = true;
    let errorMsg = '';
    
    switch(fieldId) {
        case 'authorName':
            if (!value || value.length < 2) {
                errorMsg = 'Nama minimal 2 karakter';
                isValid = false;
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!value) {
                errorMsg = 'Email wajib diisi';
                isValid = false;
            } else if (!emailRegex.test(value)) {
                errorMsg = 'Format email tidak valid';
                isValid = false;
            }
            break;
            
        case 'phone':
            const phoneNum = parseInt(value);
            if (!value) {
                errorMsg = 'Nomor telepon wajib diisi';
                isValid = false;
            } else if (isNaN(phoneNum) || phoneNum <= 0 || value.length < 10 || value.length > 13) {
                errorMsg = 'Nomor telepon harus 10-13 digit positif';
                isValid = false;
            }
            break;
            
        case 'title':
            if (!value || value.length < 5) {
                errorMsg = 'Judul minimal 5 karakter';
                isValid = false;
            }
            break;
            
        case 'category':
            if (!value) {
                errorMsg = 'Pilih kategori artikel';
                isValid = false;
            }
            break;
    }
    
    if (!isValid) {
        showFieldError(fieldId, errorMsg);
    }
    
    return isValid;
}

function showFieldError(fieldId, message) {
    const errorEl = document.getElementById(fieldId + 'Error');
    errorEl.textContent = message;
    errorEl.classList.add('show');
}

function clearFieldError(fieldId) {
    const errorEl = document.getElementById(fieldId + 'Error');
    errorEl.textContent = '';
    errorEl.classList.remove('show');
}

function clearErrors() {
    document.querySelectorAll('.error').forEach(el => {
        el.textContent = '';
        el.classList.remove('show');
    });
}

function showSuccessMessage() {
    const successMsg = document.getElementById('successMessage');
    successMsg.style.display = 'block';
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
        successMsg.style.display = 'none';
    }, 5000);
}

// ============================================
// 7. DYNAMIC ARTICLES - Add/Delete Tanpa Reload
// ============================================
let articleCounter = 5;

function initDynamicArticles() {
    // Initial data (min 4 items)
    const initialArticles = [
        { id: 1, title: "Breaking: Kebijakan Baru Pemerintah Soal Ekonomi Digital" },
        { id: 2, title: "Analisis: Dampak AI terhadap Lapangan Kerja di Indonesia" },
        { id: 3, title: "Investigasi: Korupsi di Proyek Infrastruktur Nasional" },
        { id: 4, title: "Review: Smartphone Terbaik 2026 di Bawah 5 Juta" }
    ];
    
    const dynamicList = document.getElementById('dynamicList');
    initialArticles.forEach(article => {
        const item = createDynamicItem(article);
        dynamicList.appendChild(item);
    });
}

function addArticle() {
    const input = document.getElementById('newArticleTitle');
    const title = input.value.trim();
    
    if (title.length < 3) {
        showNotification('Judul minimal 3 karakter!', 'warning');
        return;
    }
    
    const article = {
        id: ++articleCounter,
        title: title
    };
    
    const dynamicList = document.getElementById('dynamicList');
    const item = createDynamicItem(article);
    dynamicList.insertBefore(item, dynamicList.firstChild);
    
    input.value = '';
    showNotification('Artikel berhasil ditambahkan!', 'success');
}

function deleteArticle(id) {
    const item = document.querySelector(`[data-id="${id}"]`);
    if (item) {
        item.style.transform = 'scale(0.8)';
        item.style.opacity = '0';
        setTimeout(() => {
            item.remove();
            showNotification('Artikel dihapus!', 'error');
        }, 300);
    }
}

function createDynamicItem(article) {
    const item = document.createElement('div');
    item.className = 'dynamic-item';
    item.setAttribute('data-id', article.id);
    
    item.innerHTML = `
        <div>
            <h4>${article.title}</h4>
            <small>ID: #${article.id} • Ditambahkan ${formatTimeAgo()}</small>
        </div>
        <button class="delete-btn" onclick="deleteArticle(${article.id})">
            <i class="fas fa-trash"></i> Hapus
        </button>
    `;
    
    return item;
}

// ============================================
// 8. SCROLL ANIMATIONS & INTERSECTION OBSERVER
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    document.querySelectorAll('.news-card, .dynamic-item, .section-title').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });
}

// ============================================
// 9. PARTICLE BACKGROUND (Premium Effect)
// ============================================
function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: -1;
        pointer-events: none;
    `;
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 50;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
            if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
        }
        
        draw() {
            ctx.fillStyle = 'rgba(102, 126, 234, 0.3)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ============================================
// 10. HELPER FUNCTIONS
// ============================================
function formatDate(dateString) {
    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    }).format(new Date(dateString));
}

function formatNumber(num) {
    return num.toLocaleString('id-ID');
}

function formatTimeAgo() {
    return new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function showNotification(message, type = 'info') {
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        ${message}
    `;
    
    // Add styles dynamically
    notification.style.cssText = `
        position: fixed;
        top: 100px;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after delay
    setTimeout(() => {
        notification.remove();
    }, 3000);
}
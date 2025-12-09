// CJU Legal Site - Main JavaScript

// Highlight active navigation link
document.addEventListener('DOMContentLoaded', function() {
    // Get current page filename
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Get all navigation links
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    // Remove active class from all links
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to current page link
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href.endsWith(currentPage) || 
            (currentPage === '' && href === 'index.html') ||
            (currentPage === '' && href === '../index.html')) {
            link.classList.add('active');
        }
    });
});

// Filter documents by search
function filterDocuments(searchTerm) {
    const items = document.querySelectorAll('.document-item');
    const term = searchTerm.toLowerCase();
    
    items.forEach(item => {
        const title = item.querySelector('.document-title').textContent.toLowerCase();
        const meta = item.querySelector('.document-meta').textContent.toLowerCase();
        
        if (title.includes(term) || meta.includes(term)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Smooth scroll to anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add fade-in animation to cards on scroll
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

// Apply animation to cards
document.querySelectorAll('.card, .article-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Mobile menu close on link click
const navbarCollapse = document.querySelector('.navbar-collapse');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
            const navbarToggler = document.querySelector('.navbar-toggler');
            navbarToggler.click();
        }
    });
});

// Add search functionality with 'Ctrl+K' shortcut
document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const docSearch = document.getElementById('docSearch');
        if (docSearch) {
            docSearch.focus();
        }
    }
});

// Console welcome message
console.log('%c🏛️ Юридичне управління ЗСУ', 
    'font-size: 18px; font-weight: bold; color: #d4af37; text-shadow: 0 0 5px #1a3a52;');
console.log('%cДобро пожалувати на офіційний сайт!', 
    'font-size: 12px; color: #1a3a52;');

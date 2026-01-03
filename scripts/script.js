// Slide Menu with toggle functionality
const menuButton = document.getElementById('menuButton');
const slideMenu = document.getElementById('slideMenu');
const closeMenu = document.getElementById('closeMenu');

function toggleMenu() {
    slideMenu.classList.toggle('active');
}

function closeMenuFunc() {
    slideMenu.classList.remove('active');
}

menuButton.addEventListener('click', toggleMenu);
closeMenu.addEventListener('click', closeMenuFunc);

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!slideMenu.contains(e.target) && !menuButton.contains(e.target) && slideMenu.classList.contains('active')) {
        closeMenuFunc();
    }
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');
const toggleThemeBtn = document.getElementById('toggleThemeBtn');
const body = document.body;

function toggleTheme() {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    themeIcon.className = newTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    
    localStorage.setItem('theme', newTheme);
}

themeToggle.addEventListener('click', toggleTheme);
toggleThemeBtn.addEventListener('click', toggleTheme);

// Copy to clipboard - FIXED VERSION
const contactItems = document.querySelectorAll('.contact-item');

contactItems.forEach(item => {
    const copyBtn = item.querySelector('.copy-btn');
    
    copyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        copyText(item);
    });
    
    item.addEventListener('click', () => {
        copyText(item);
    });
});

function copyText(item) {
    const textToCopy = item.getAttribute('data-copy');
    
    navigator.clipboard.writeText(textToCopy).then(() => {
        const copyBtn = item.querySelector('.copy-btn');
        const originalIcon = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i>';
        copyBtn.style.color = '#00ff00';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalIcon;
            copyBtn.style.color = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        const copyBtn = item.querySelector('.copy-btn');
        const originalIcon = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i>';
        copyBtn.style.color = '#00ff00';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalIcon;
            copyBtn.style.color = '';
        }, 2000);
    });
}

// Smooth scrolling
const menuItems = document.querySelectorAll('.menu-item[data-section]');

menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = item.getAttribute('data-section');
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            closeMenuFunc();
        }
    });
});

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
body.setAttribute('data-theme', savedTheme);
themeIcon.className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';

// Scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const animatedElements = entry.target.querySelectorAll('.animate');
            animatedElements.forEach(element => {
                element.style.animationPlayState = 'running';
            });
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});
// Particle Background Animation for Hero
class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > this.canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > this.canvas.height || this.y < 0) this.speedY = -this.speedY;
    }

    draw() {
        this.ctx.fillStyle = `rgba(255, 215, 0, ${this.opacity})`;
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        this.ctx.fill();
    }
}

function initParticles() {
    const canvas = document.getElementById('hero-particles');
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = document.querySelector('.hero').offsetHeight;

    const particles = [];
    for (let i = 0; i < 100; i++) {
        particles.push(new Particle(canvas));
    }

    function animate() {
        canvas.width = window.innerWidth; // Responsive
        canvas.height = document.querySelector('.hero').offsetHeight;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animate);
    }
    animate();
}

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

function setTheme(isLight) {
    if (isLight) {
        body.classList.add('light');
        themeToggle.setAttribute('title', 'Switch to dark mode');
        themeToggle.setAttribute('aria-label', 'Switch to dark mode');
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.remove('light');
        themeToggle.setAttribute('title', 'Switch to light mode');
        themeToggle.setAttribute('aria-label', 'Switch to light mode');
        localStorage.setItem('theme', 'dark');
    }
}

themeToggle.addEventListener('click', () => {
    const isLight = !body.classList.contains('light');
    setTheme(isLight);
});

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme === 'light');

// Init on load/resize
window.addEventListener('load', initParticles);
window.addEventListener('resize', initParticles);

// Mobile Navbar Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Navbar shrink on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(30px)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.1)';
    }
});

// Navbar active link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Typing Effect
const typeEffect = document.getElementById('type-effect');
const texts = ['Dip Pal', 'Full Stack Developer', 'MERN Stack Developer'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentText = texts[textIndex];
    if (isDeleting) {
        typeEffect.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typeEffect.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    const typeSpeed = isDeleting ? 50 : 150;
    setTimeout(typeWriter, typeSpeed);

    if (!isDeleting && charIndex === currentText.length) {
        setTimeout(() => isDeleting = true, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
    }
}
typeWriter();

// Animate Counters
const counters = document.querySelectorAll('.counter');
const animateCounters = () => {
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const increment = target / 100;
        let current = 0;
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + (target > 100 ? '+' : '%');
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target + (target > 100 ? '+' : '%');
            }
        };
        updateCounter();
    });
};

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            if (entry.target.classList.contains('hero-stats')) {
                animateCounters();
            }
            if (entry.target.closest('.skills')) {
                animateSkillBars();
            }
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.hero-stats, .skills-grid, .about-grid, .education-grid, .projects-grid').forEach(el => {
    observer.observe(el);
});

// Skill Bars Animation
function animateSkillBars() {
    document.querySelectorAll('.skill-progress').forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
    });
}

// Projects Data
const projects = [
    {
        title: 'Todo List App',
        desc: 'Full-featured todo app with localStorage, drag & drop, categories.',
        tags: ['JavaScript', 'HTML', 'CSS'],
        category: 'web',
        image: 'https://via.placeholder.com/400x200/ffd700/000000?text=Todo+App',
        link: '#'
    },
    {
        title: 'Weather App',
        desc: 'Real-time weather dashboard with OpenWeatherMap API, forecasts, geolocation.',
        tags: ['JavaScript', 'API', 'Responsive'],
        category: 'web',
        image: 'https://via.placeholder.com/400x200/ffd700/000000?text=Weather',
        link: '#'
    },
    {
        title: 'Blog App (MERN)',
        desc: 'Full-stack blog with CRUD, authentication, MongoDB, React frontend.',
        tags: ['MERN', 'Node', 'React', 'MongoDB'],
        category: 'mern',
        image: 'https://via.placeholder.com/400x200/ffd700/000000?text=Blog+MERN',
        link: '#'
    },
    {
        title: 'E-commerce Dashboard',
        desc: 'Admin dashboard with charts, sales analytics, responsive design.',
        tags: ['React', 'Chart.js', 'Tailwind'],
        category: 'web',
        image: 'https://via.placeholder.com/400x200/ffd700/000000?text=E-commerce',
        link: '#'
    },
    {
        title: 'Quiz Application',
        desc: 'Interactive quiz app with timer, scores, multiple categories.',
        tags: ['JavaScript', 'LocalStorage'],
        category: 'other',
        image: 'https://via.placeholder.com/400x200/ffd700/000000?text=Quiz',
        link: '#'
    },
    {
        title: 'Portfolio Website',
        desc: 'This very portfolio - dynamic, responsive, animated.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        category: 'web',
        image: 'https://via.placeholder.com/400x200/ffd700/000000?text=Portfolio',
        link: '#'
    }
];

// Render Projects
const projectsGrid = document.getElementById('projects-grid');
function renderProjects(projectList) {
    projectsGrid.innerHTML = projectList.map(project => `
        <div class="project-card ${project.category}" data-category="${project.category}">
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p>${project.desc}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');

    // Add click events for lightbox
    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.addEventListener('click', () => openLightbox(projects[index]));
    });
}

// Initial render
renderProjects(projects);

// Project Filters
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);
        renderProjects(filtered);
    });
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const closeBtn = document.querySelector('.close');

function openLightbox(project) {
    document.getElementById('lightbox-img').src = project.image;
    document.getElementById('lightbox-title').textContent = project.title;
    document.getElementById('lightbox-text').textContent = project.desc;
    document.getElementById('lightbox-link').href = project.link;
    lightbox.classList.add('active');
}

closeBtn.addEventListener('click', () => lightbox.classList.remove('active'));
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
});

// Contact Form
const contactForm = document.getElementById('contact-form');
const successMsg = document.getElementById('success-msg');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simple validation
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (name && email && message) {
        // Simulate send
        successMsg.style.display = 'block';
        contactForm.reset();
        setTimeout(() => successMsg.style.display = 'none', 5000);
        
        // In production, use EmailJS or fetch to backend
        console.log('Form submitted:', { name, email, message });
    } else {
        alert('Please fill all required fields.');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Footer Functionality - Back to Top
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Observe footer for fade-in animation
observer.observe(document.querySelector('.footer'));

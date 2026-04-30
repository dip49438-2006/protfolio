// Particle Background Animation for Hero
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

class Particle {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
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

let particleCanvas = null;
let particleCtx = null;
let particles = [];
let particleAnimationId = null;
let particlesPaused = false;

function stopParticles() {
    particlesPaused = true;
    if (particleAnimationId) {
        cancelAnimationFrame(particleAnimationId);
        particleAnimationId = null;
    }
}

function debounce(fn, delay = 150) {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
    };
}

function getParticleCount() {
    if (window.innerWidth < 480) return 28;
    if (window.innerWidth < 768) return 45;
    return 70;
}

function resizeParticleCanvas() {
    if (!particleCanvas) return;
    const hero = document.querySelector('.hero');
    if (!hero) return;
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = hero.offsetHeight;
}

function createParticles() {
    if (!particleCanvas || !particleCtx) return;
    particles = Array.from({ length: getParticleCount() }, () => new Particle(particleCanvas, particleCtx));
}

function initParticles() {
    if (prefersReducedMotion) return;
    if (particlesPaused) return;
    particleCanvas = document.getElementById('hero-particles');
    if (!particleCanvas) return;
    particleCtx = particleCanvas.getContext('2d');
    if (!particleCtx) return;

    resizeParticleCanvas();
    createParticles();

    if (particleAnimationId) cancelAnimationFrame(particleAnimationId);

    function animate() {
        if (particlesPaused) return;
        particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        particleAnimationId = requestAnimationFrame(animate);
    }
    animate();
}

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

function setTheme(isLight) {
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (isLight) {
        body.classList.add('light');
        themeToggle.setAttribute('title', 'Switch to dark mode');
        themeToggle.setAttribute('aria-label', 'Switch to dark mode');
        localStorage.setItem('theme', 'light');
        themeColorMeta?.setAttribute('content', '#f8fafc');
        stopParticles();
    } else {
        body.classList.remove('light');
        themeToggle.setAttribute('title', 'Switch to light mode');
        themeToggle.setAttribute('aria-label', 'Switch to light mode');
        localStorage.setItem('theme', 'dark');
        themeColorMeta?.setAttribute('content', '#0a0a0a');
        particlesPaused = false;
        initParticles();
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isLight = !body.classList.contains('light');
        setTheme(isLight);
    });
}

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme === 'light');

// Init on load/resize
window.addEventListener('load', initParticles);
window.addEventListener('load', fetchGitHubPresence);
window.addEventListener('resize', debounce(() => {
    if (!particleCanvas) return;
    resizeParticleCanvas();
    createParticles();
}, 180));

// Mobile Navbar Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger?.classList.remove('active');
    navMenu?.classList.remove('active');
}));

const navbar = document.querySelector('.navbar');
const sections = Array.from(document.querySelectorAll('section[id]'));
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
let backToTop = null;
const scrollProgress = document.getElementById('scroll-progress');
const localTimeLabel = document.getElementById('local-time');
const toastContainer = document.getElementById('toast-container');
const submitOverlay = document.getElementById('submit-overlay');
const submitTitle = document.getElementById('submit-title');
const submitText = document.getElementById('submit-text');
const presenceStatus = document.getElementById('presence-status');
const githubReposCount = document.getElementById('github-repos-count');
const githubFollowers = document.getElementById('github-followers');
const githubStars = document.getElementById('github-stars');
const liveProjectsGrid = document.getElementById('live-projects-grid');
const liveProjectsUpdated = document.getElementById('live-projects-updated');
const refreshPresenceBtn = document.getElementById('refresh-presence-btn');
const aiLauncher = document.getElementById('ai-launcher');
const aiPanel = document.getElementById('ai-panel');
const aiClose = document.getElementById('ai-close');
const aiChat = document.getElementById('ai-chat');
const aiForm = document.getElementById('ai-form');
const aiInput = document.getElementById('ai-input');
const aiStatus = document.getElementById('ai-status');
const aiCopyLastBtn = document.getElementById('ai-copy-last');
const aiClearBtn = document.getElementById('ai-clear');
const aiExportBtn = document.getElementById('ai-export');
const aiAdminOpenBtn = document.getElementById('ai-admin-open');
const aiStorageKey = 'portfolioAiConversation';
const portfolioSettingsKey = 'portfolioAdminSettings';
let aiConversation = [];

function getDefaultPortfolioSettings() {
    return {
        cvHref: './assets/DIP%20PAL_CV.pdf',
        cvDataUrl: '',
        cvDownloadName: 'DIP PAL_CV.pdf',
        heroFirstName: 'Dip',
        heroLastName: 'Pal',
        heroSubtitle: 'Full Stack & MERN Developer | BCA Student | Passionate Coder',
        aboutLine1: "Hi, I'm Dip Pal, a passionate Full Stack Developer from Kalna, West Bengal. Currently pursuing BCA at Supreme Institute of Management and Technology.",
        aboutLine2: 'I specialize in building responsive, user-friendly websites and applications using modern technologies. Love turning complex problems into elegant solutions!',
        birthday: '14/02/2006',
        location: 'Kalna, West Bengal',
        postalCode: '712512',
        email: 'dip49438@gmail.com',
        phone: '+91 9339355429',
        socialFacebook: 'https://www.facebook.com/share/18WxpdoXS3/',
        socialInstagram: 'https://www.instagram.com/dippal7639?igsh=MXgyYTF4cHZvancyOA==',
        socialGithub: 'https://github.com/dip49438-2006',
        socialLinkedin: 'https://www.linkedin.com/in/dip-pal-394704288',
        education: [
            {
                title: 'Secondary',
                meta: '2021 - Kalna Ambika Mahismardini High School',
                description: 'Completed secondary education in 2021 from Kalna Ambika Mahismardini High School.'
            },
            {
                title: 'Higher Secondary',
                meta: "2023 - Kalna Maharaja's High School",
                description: "Completed higher secondary in 2023 from Kalna Maharaja's High School."
            },
            {
                title: 'BCA (Present)',
                meta: '2023 - Present | Supreme Institute Management And Technology',
                description: 'Currently pursuing BCA (Bachelor of Computer Applications) since 2023.'
            }
        ],
        skills: [
            { name: 'HTML/CSS/JS', level: 95 },
            { name: 'React', level: 85 },
            { name: 'Node/Express', level: 80 },
            { name: 'MongoDB', level: 78 },
            { name: 'C', level: 75 },
            { name: 'MySQL', level: 82 },
            { name: 'Python', level: 90 },
            { name: 'Java', level: 70 }
        ]
    };
}

function loadPortfolioSettings() {
    const defaults = getDefaultPortfolioSettings();

    try {
        const stored = JSON.parse(localStorage.getItem(portfolioSettingsKey) || '{}');
        const education = Array.isArray(stored.education) && stored.education.length
            ? stored.education
            : defaults.education;
        const skills = Array.isArray(stored.skills) && stored.skills.length
            ? stored.skills
            : defaults.skills;

        return {
            ...defaults,
            ...stored,
            cvHref: typeof stored.cvHref === 'string' && stored.cvHref.trim()
                ? (stored.cvHref.replace('./DIP%20PAL_CV.pdf', './assets/DIP%20PAL_CV.pdf'))
                : defaults.cvHref,
            cvDataUrl: typeof stored.cvDataUrl === 'string' ? stored.cvDataUrl : '',
            heroFirstName: typeof stored.heroFirstName === 'string' ? stored.heroFirstName : defaults.heroFirstName,
            heroLastName: typeof stored.heroLastName === 'string' ? stored.heroLastName : defaults.heroLastName,
            birthday: typeof stored.birthday === 'string' ? stored.birthday : defaults.birthday,
            location: typeof stored.location === 'string' ? stored.location : defaults.location,
            postalCode: typeof stored.postalCode === 'string' ? stored.postalCode : defaults.postalCode,
            socialFacebook: typeof stored.socialFacebook === 'string' ? stored.socialFacebook : defaults.socialFacebook,
            socialInstagram: typeof stored.socialInstagram === 'string' ? stored.socialInstagram : defaults.socialInstagram,
            socialGithub: typeof stored.socialGithub === 'string' ? stored.socialGithub : defaults.socialGithub,
            socialLinkedin: typeof stored.socialLinkedin === 'string' ? stored.socialLinkedin : defaults.socialLinkedin,
            education: education
                .map((entry) => ({
                    title: typeof entry?.title === 'string' ? entry.title.trim() : '',
                    meta: typeof entry?.meta === 'string' ? entry.meta.trim() : '',
                    description: typeof entry?.description === 'string' ? entry.description.trim() : ''
                }))
                .filter((entry) => entry.title || entry.meta || entry.description),
            skills: skills.map((source, index) => {
                const fallback = defaults.skills[index % defaults.skills.length] || defaults.skills[0];
                const parsedLevel = Number(source.level);
                return {
                    name: typeof source.name === 'string' && source.name.trim() ? source.name.trim() : fallback.name,
                    level: Number.isFinite(parsedLevel) ? Math.min(100, Math.max(0, parsedLevel)) : fallback.level
                };
            }).filter((entry) => entry.name)
        };
    } catch {
        return defaults;
    }
}

async function forceFileDownload(url, fileName) {
    if (!url) return;

    const triggerDownload = (downloadUrl) => {
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = fileName || 'DIP PAL_CV.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
    };

    if (url.startsWith('data:')) {
        triggerDownload(url);
        return;
    }

    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) {
        throw new Error('Download failed');
    }

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    triggerDownload(objectUrl);
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

function bindCvDownloadHandler() {
    const cvLink = document.getElementById('nav-cv-link');
    if (!cvLink || cvLink.dataset.downloadBound === 'true') return;

    cvLink.dataset.downloadBound = 'true';
    cvLink.addEventListener('click', async (event) => {
        event.preventDefault();

        const href = cvLink.getAttribute('href') || cvLink.href;
        const fileName = cvLink.getAttribute('download') || 'DIP PAL_CV.pdf';

        try {
            await forceFileDownload(href, fileName);
        } catch {
            window.location.href = href;
        }
    });
}

function applyPortfolioSettings() {
    const settings = loadPortfolioSettings();

    const cvLink = document.getElementById('nav-cv-link');
    if (cvLink) {
        const isUploadedCv = typeof settings.cvDataUrl === 'string' && settings.cvDataUrl.startsWith('data:application/pdf');
        cvLink.href = isUploadedCv ? settings.cvDataUrl : (settings.cvHref || './assets/DIP%20PAL_CV.pdf');
        cvLink.setAttribute('download', settings.cvDownloadName || 'DIP PAL_CV.pdf');
    }
    bindCvDownloadHandler();

    // Hero Section
    const typeEffect = document.getElementById('type-effect');
    if (typeEffect) {
        const firstName = settings.heroFirstName || 'Dip';
        const lastName = settings.heroLastName || 'Pal';
        typeEffect.textContent = `${firstName} ${lastName}`;
    }

    const heroSubtitle = document.getElementById('hero-subtitle');
    if (heroSubtitle && settings.heroSubtitle) {
        heroSubtitle.textContent = settings.heroSubtitle;
    }

    // About Lines
    const aboutLine1 = document.getElementById('about-line-1');
    const aboutLine2 = document.getElementById('about-line-2');
    if (aboutLine1 && settings.aboutLine1) aboutLine1.textContent = settings.aboutLine1;
    if (aboutLine2 && settings.aboutLine2) aboutLine2.textContent = settings.aboutLine2;

    // About Info (Birthday, Location, Phone, Email)
    const aboutInfoParagraphs = document.querySelectorAll('.about-info p');
    if (aboutInfoParagraphs.length > 0) {
        aboutInfoParagraphs.forEach((p, idx) => {
            if (idx === 0 && settings.birthday) {
                p.innerHTML = `<i class="fas fa-calendar-alt"></i> ${settings.birthday}`;
            } else if (idx === 1 && settings.email) {
                p.innerHTML = `<i class="fas fa-envelope"></i> <span id="about-email-text">${settings.email}</span>`;
            } else if (idx === 2 && settings.phone) {
                p.innerHTML = `<i class="fas fa-phone"></i> <span id="about-phone-text">${settings.phone}</span>`;
            } else if (idx === 3 && settings.postalCode) {
                p.innerHTML = `<i class="fas fa-map-marker-alt"></i> PIN: ${settings.postalCode}`;
            }
        });
    }

    // Contact Section
    const contactEmailLink = document.getElementById('contact-email-link');
    const contactPhoneLink = document.getElementById('contact-phone-link');
    const contactEmailText = document.getElementById('contact-email-text');
    const contactPhoneText = document.getElementById('contact-phone-text');

    if (contactEmailLink && settings.email) {
        contactEmailLink.href = `mailto:${settings.email}`;
    }

    if (contactPhoneLink && settings.phone) {
        const normalizedPhone = settings.phone.replace(/\s+/g, '');
        contactPhoneLink.href = `tel:${normalizedPhone}`;
    }

    if (contactEmailText && settings.email) contactEmailText.textContent = settings.email;
    if (contactPhoneText && settings.phone) contactPhoneText.textContent = settings.phone;

    // Social Links
    const socialLinks = {
        facebook: document.querySelector('.contact-social.facebook'),
        instagram: document.querySelector('.contact-social.instagram'),
        github: document.querySelector('.contact-social.github'),
        linkedin: document.querySelector('.contact-social.linkedin')
    };

    if (socialLinks.facebook && settings.socialFacebook) {
        socialLinks.facebook.href = settings.socialFacebook;
    }
    if (socialLinks.instagram && settings.socialInstagram) {
        socialLinks.instagram.href = settings.socialInstagram;
    }
    if (socialLinks.github && settings.socialGithub) {
        socialLinks.github.href = settings.socialGithub;
    }
    if (socialLinks.linkedin && settings.socialLinkedin) {
        socialLinks.linkedin.href = settings.socialLinkedin;
    }

    // Education Grid
    const educationGrid = document.getElementById('education-grid');
    if (educationGrid) {
        const iconClasses = ['fas fa-school', 'fas fa-graduation-cap', 'fas fa-laptop-code', 'fas fa-book-open', 'fas fa-award'];
        const educationSource = settings.education.length ? settings.education : getDefaultPortfolioSettings().education;
        educationGrid.innerHTML = '';

        educationSource.forEach((entry, index) => {
            const card = document.createElement('article');
            card.className = 'education-card';

            const iconWrap = document.createElement('div');
            iconWrap.className = 'edu-icon';
            const icon = document.createElement('i');
            icon.className = iconClasses[index % iconClasses.length];
            iconWrap.appendChild(icon);

            const title = document.createElement('h3');
            title.textContent = entry.title || 'Education';

            const meta = document.createElement('p');
            meta.className = 'edu-meta';
            meta.textContent = entry.meta || '';

            const desc = document.createElement('p');
            desc.textContent = entry.description || '';

            card.appendChild(iconWrap);
            card.appendChild(title);
            card.appendChild(meta);
            card.appendChild(desc);
            educationGrid.appendChild(card);
        });
    }

    // Skills Grid
    const skillsGrid = document.getElementById('skills-grid');
    if (skillsGrid) {
        const skillSource = settings.skills.length ? settings.skills : getDefaultPortfolioSettings().skills;
        const iconClasses = ['fab fa-html5', 'fab fa-react', 'fab fa-node-js', 'fas fa-database', 'fas fa-code', 'fas fa-server', 'fab fa-python', 'fab fa-java'];
        skillsGrid.innerHTML = '';

        skillSource.forEach((entry, index) => {
            const item = document.createElement('div');
            item.className = 'skill-item';

            const icon = document.createElement('i');
            icon.className = iconClasses[index % iconClasses.length];

            const name = document.createElement('span');
            name.className = 'skill-name';
            name.textContent = entry.name || `Skill ${index + 1}`;

            const bar = document.createElement('div');
            bar.className = 'skill-bar';

            const progress = document.createElement('div');
            progress.className = 'skill-progress';
            progress.setAttribute('data-width', String(entry.level));
            progress.style.width = '0%';

            bar.appendChild(progress);
            item.appendChild(icon);
            item.appendChild(name);
            item.appendChild(bar);
            skillsGrid.appendChild(item);
        });
    }
}

applyPortfolioSettings();

function openAdminLoginPage(delay = 0) {
    const adminTarget = sessionStorage.getItem('portfolioAdminAuth') === 'true' ? 'adminpanel.html' : 'admin.html';
    const navigate = () => {
        window.location.href = adminTarget;
    };

    if (delay > 0) {
        setTimeout(navigate, delay);
        return;
    }

    navigate();
}

function saveAiConversation() {
    localStorage.setItem(aiStorageKey, JSON.stringify(aiConversation));
    if (aiStatus) {
        aiStatus.textContent = aiConversation.length ? `Saved ${aiConversation.length} messages` : 'Chat memory ready';
    }
}

function loadAiConversation() {
    try {
        const stored = JSON.parse(localStorage.getItem(aiStorageKey) || '[]');
        if (Array.isArray(stored)) {
            aiConversation = stored.filter(entry => entry && typeof entry.text === 'string' && typeof entry.role === 'string');
        }
    } catch {
        aiConversation = [];
    }
}

function formatAiTime(timestamp = Date.now()) {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function renderAiConversation() {
    if (!aiChat) return;
    aiChat.innerHTML = '';

    if (!aiConversation.length) {
        appendAiMessage('Hi, I am the portfolio assistant. Ask me about skills, projects, or contact details.', 'assistant', Date.now(), false);
        return;
    }

    aiConversation.forEach(message => {
        appendAiMessage(message.text, message.role, message.timestamp, false);
    });
    aiChat.scrollTop = aiChat.scrollHeight;
}

function appendAiMessage(text, role = 'assistant', timestamp = Date.now(), persist = true) {
    if (!aiChat) return;
    const bubble = document.createElement('div');
    bubble.className = `ai-bubble ai-bubble-${role}`;
    bubble.dataset.role = role;
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    bubble.appendChild(paragraph);
    const meta = document.createElement('span');
    meta.className = 'ai-bubble-meta';
    meta.textContent = formatAiTime(timestamp);
    bubble.appendChild(meta);
    aiChat.appendChild(bubble);
    aiChat.scrollTop = aiChat.scrollHeight;

    if (persist) {
        aiConversation.push({ role, text, timestamp });
        saveAiConversation();
    }
}

function showAiTypingIndicator() {
    if (!aiChat) return null;
    const typing = document.createElement('div');
    typing.className = 'ai-bubble ai-bubble-assistant ai-typing';
    typing.id = 'ai-typing';
    typing.innerHTML = '<span class="ai-typing-dots"><i></i><i></i><i></i></span>';
    aiChat.appendChild(typing);
    aiChat.scrollTop = aiChat.scrollHeight;
    return typing;
}

function removeAiTypingIndicator() {
    document.getElementById('ai-typing')?.remove();
}

function getAiCommandResponse(command, rest = '') {
    const cleaned = rest.trim();

    switch (command) {
        case 'help':
            return 'Commands: /skills, /projects, /contact, /availability, /about, /education, /admin, /theme, /clear, /export, /help.';
        case 'skills':
            return 'Core skills: HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, MySQL, Python, and Java.';
        case 'projects':
            return getAiResponse('projects');
        case 'contact':
            return 'Use dip49438@gmail.com, +91 9339355429, or the contact form to send a message directly.';
        case 'availability':
            return 'I’m open to work. The hero section and contact form are ready for new opportunities.';
        case 'about':
            return 'I’m Dip Pal, a Full Stack and MERN developer from Kalna, West Bengal, currently pursuing BCA.';
        case 'education':
            return 'Education: Kalna Ambika Mahismardini High School, Kalna Maharaja\'s High School, and BCA at Supreme Institute of Management and Technology.';
        case 'admin':
        case 'adminpanel':
            openAdminLoginPage(450);
            return 'Opening admin control panel...';
        case 'theme': {
            const isLight = !body.classList.contains('light');
            setTheme(isLight);
            return isLight ? 'Switched to light mode.' : 'Switched to dark mode.';
        }
        case 'clear':
            clearAiConversation();
            return 'Conversation cleared.';
        case 'export':
            exportAiConversation();
            return 'Export started. Your chat transcript was downloaded.';
        default:
            return cleaned ? getAiResponse(cleaned) : getAiResponse(command);
    }
}

function extractGitHubProjectNames() {
    return githubProjects.length ? githubProjects.slice(0, 3).map(project => project.title) : [];
}

const portfolioQA = [
    {
        patterns: ['skill', 'tech', 'stack', 'frontend', 'backend', 'mern', 'language', 'javascript', 'python', 'java', 'react', 'node', 'mongodb', 'mysql'],
        answer: () => 'I specialize in the MERN stack (MongoDB, Express, React, Node.js). My toolkit includes HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, MySQL, Python, and Java. I build responsive, clean, and user-centric web applications.'
    },
    {
        patterns: ['project', 'github', 'repo', 'work'],
        answer: () => {
            const projectNames = extractGitHubProjectNames();
            const projectLine = projectNames.length ? `Recent GitHub projects: ${projectNames.join(', ')}.` : 'I am currently loading my GitHub repositories.';
            return `${projectLine} Any repo you push to GitHub user dip49438-2006 appears here automatically.`;
        }
    },
    {
        patterns: ['contact', 'email', 'phone', 'reach', 'message'],
        answer: 'You can contact me at dip49438@gmail.com or via phone at +91 9339355429. Feel free to use the contact form on this page!'
    },
    {
        patterns: ['available', 'hire', 'job', 'work status', 'opportunity'],
        answer: 'I am currently available for freelance projects and full-time opportunities. Let�s collaborate!'
    },
    {
        patterns: ['education', 'college', 'school', 'degree', 'study', 'bca'],
        answer: 'I completed my schooling at Kalna Ambika Mahismardini High School and Kalna Maharaja\'s High School. I am currently pursuing a BCA degree at Supreme Institute of Management and Technology.'
    },
    {
        patterns: ['birthday', 'age', 'born', 'location', 'live', 'where'],
        answer: 'I was born on January 10, 2006, and I am based in West Bengal, India.'
    },
    {
        patterns: ['resume', 'cv', 'download cv', 'pdf'],
        answer: 'You can download my CV by clicking the "Download CV" button in the Hero section of this portfolio.'
    },
    {
        patterns: ['how', 'portfolio', 'make', 'built', 'working'],
        answer: 'This portfolio is built using Vanilla JavaScript, HTML5, and CSS3. It features a custom AI assistant, GitHub API integration, and a glassmorphism design.'
    },
    {
        patterns: ['social', 'linkedin', 'instagram', 'facebook', 'connect'],
        answer: 'You can find me on LinkedIn and Instagram. Check the footer or "Find Me In" section for direct links!'
    },
    {
        patterns: ['experience', 'learning', 'how long', 'journey'],
        answer: 'I have been coding for several years, constantly learning new technologies. My focus is on mastering full-stack development and solving real-world problems.'
    },
    {
        patterns: ['hobby', 'interest', 'outside work', 'free time'],
        answer: 'Beyond coding, I enjoy exploring new tech gadgets, contributing to open-source, and continuously improving my design skills.'
    },
    {
        patterns: ['collab', 'partner', 'together'],
        answer: 'I love collaborating on innovative projects! Reach out via email, and let�s discuss how we can work together.'
    },
    {
        patterns: ['price', 'rate', 'cost', 'charge', 'money'],
        answer: 'My rates depend on the project scope and complexity. Contact me with your requirements for a custom quote.'
    },
    {
        patterns: ['theme', 'dark', 'light', 'mode', 'toggle'],
        answer: 'You can toggle between Dark and Light modes using the theme icon in the navigation bar.'
    },
    {
        patterns: ['feature', 'what can you do', 'ai', 'chatbot'],
        answer: 'I can answer questions about my skills, projects, contact info, and more. Try asking about "skills" or "recent projects"!'
    },
    {
        patterns: ['programming', 'code', 'coding'],
        answer: 'I use JavaScript as my primary language, but I also work with Python, Java, and SQL for various backend and data tasks.'
    },
    {
        patterns: ['strength', 'advantage', 'why me', 'best'],
        answer: 'My strengths lie in my dedication to clean code, fast learning ability, and passion for creating seamless user experiences.'
    },
    {
        patterns: ['mern', 'mongo', 'express', 'node'],
        answer: 'Yes, I am a MERN stack developer. I specialize in building full-stack applications using MongoDB, Express, React, and Node.js.'
    },
    {
        patterns: ['frontend', 'ui', 'ux', 'design'],
        answer: 'I focus on creating modern, responsive, and intuitive user interfaces using React and modern CSS techniques.'
    },
    {
        patterns: ['backend', 'server', 'api'],
        answer: 'I build robust backends using Node.js and Express, with database integration via MongoDB or MySQL.'
    },
    {
        patterns: ['react'],
        answer: 'React is my favorite library for building dynamic and efficient user interfaces.'
    },
    {
        patterns: ['python'],
        answer: 'I use Python for scripting, data handling, and sometimes for backend logic when required.'
    },
    {
        patterns: ['java'],
        answer: 'I have experience with Java, particularly for object-oriented programming foundations.'
    },
    {
        patterns: ['database', 'sql', 'nosql'],
        answer: 'I work with both NoSQL (MongoDB) and SQL (MySQL) databases depending on the project requirements.'
    },
    {
        patterns: ['deployment', 'host', 'live'],
        answer: 'I typically deploy my projects on platforms like Vercel, Netlify, or Heroku to make them accessible to everyone.'
    },
    {
        patterns: ['hello', 'hi', 'hey', 'greetings'],
        answer: 'Hello! How can I help you today? Feel free to ask about my skills or projects.'
    }
];

function findBestQAMatch(input) {
    const lowercaseInput = input.toLowerCase();
    
    for (const entry of portfolioQA) {
        if (entry.patterns.some(pattern => lowercaseInput.includes(pattern))) {
            return typeof entry.answer === 'function' ? entry.answer() : entry.answer;
        }
    }
    return null;
}

function getAiResponse(rawInput) {
    const input = rawInput.toLowerCase().trim();

    if (!input) return 'Ask me about my skills, projects, contact details, availability, or GitHub.';
    
    if (input.startsWith('/')) {
        const [command, ...rest] = input.slice(1).split(' ');
        return getAiCommandResponse(command, rest.join(' '));
    }

    const matchedResponse = findBestQAMatch(input);
    if (matchedResponse) {
        return matchedResponse;
    }

    return "I'm not sure about that. Try asking about my skills, projects, or contact info!";
}

function clearAiConversation() {
    aiConversation = [];
    localStorage.removeItem(aiStorageKey);
    renderAiConversation();
    if (aiStatus) aiStatus.textContent = 'Chat memory cleared';
}

function exportAiConversation() {
    const transcript = aiConversation.length
        ? aiConversation.map(message => `[${formatAiTime(message.timestamp)}] ${message.role.toUpperCase()}: ${message.text}`).join('\n')
        : '[No conversation yet]';

    const blob = new Blob([transcript], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-ai-chat.txt';
    link.click();
    URL.revokeObjectURL(url);
}

function getLastAssistantReply() {
    for (let index = aiConversation.length - 1; index >= 0; index -= 1) {
        if (aiConversation[index].role === 'assistant') return aiConversation[index].text;
    }
    return '';
}

function openAiPanel() {
    if (!aiPanel || !aiLauncher) return;
    aiPanel.hidden = false;
    aiLauncher.setAttribute('aria-expanded', 'true');
    if (!aiChat?.children.length) renderAiConversation();
    aiInput?.focus();
}

function closeAiPanel() {
    if (!aiPanel || !aiLauncher) return;
    aiPanel.hidden = true;
    aiLauncher.setAttribute('aria-expanded', 'false');
}

aiLauncher?.addEventListener('click', () => {
    if (aiPanel?.hidden) {
        openAiPanel();
    } else {
        closeAiPanel();
    }
});

aiClose?.addEventListener('click', closeAiPanel);

aiCopyLastBtn?.addEventListener('click', async () => {
    const lastReply = getLastAssistantReply();
    if (!lastReply) {
        showToast('No assistant reply to copy yet', 'warning');
        return;
    }

    try {
        await navigator.clipboard.writeText(lastReply);
        showToast('Last reply copied', 'success');
    } catch {
        showToast('Copy failed. Please copy manually.', 'error');
    }
});

aiClearBtn?.addEventListener('click', () => {
    clearAiConversation();
    openAiPanel();
    appendAiMessage('Conversation cleared. Ask me anything about the portfolio.', 'assistant');
});

aiExportBtn?.addEventListener('click', exportAiConversation);
aiAdminOpenBtn?.addEventListener('click', () => {
    openAdminLoginPage();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && aiPanel && !aiPanel.hidden) {
        closeAiPanel();
    }
});

document.querySelectorAll('[data-ai-prompt]').forEach(button => {
    button.addEventListener('click', () => {
        const prompt = button.getAttribute('data-ai-prompt') || '';
        openAiPanel();
        if (prompt === '/help') {
            appendAiMessage(prompt, 'user');
            appendAiMessage(getAiCommandResponse('help'), 'assistant');
        } else {
            appendAiMessage(prompt, 'user');
            showAiTypingIndicator();
            setTimeout(() => {
                removeAiTypingIndicator();
                appendAiMessage(getAiResponse(prompt), 'assistant');
            }, 500);
        }
        if (aiInput) aiInput.value = '';
    });
});

aiForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const prompt = aiInput?.value.trim() || '';
    if (!prompt) return;
    openAiPanel();
    appendAiMessage(prompt, 'user');
    showAiTypingIndicator();
    setTimeout(() => {
        removeAiTypingIndicator();
        appendAiMessage(getAiResponse(prompt), 'assistant');
    }, 650);
    if (aiInput) aiInput.value = '';
});

loadAiConversation();
renderAiConversation();

function showToast(message, variant = 'info') {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${variant}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
        toast.classList.remove('show');
        toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 2200);
}

function openSubmitOverlay(title, text) {
    if (submitTitle) submitTitle.textContent = title;
    if (submitText) submitText.textContent = text;
    submitOverlay?.removeAttribute('hidden');
}

function closeSubmitOverlay() {
    submitOverlay?.setAttribute('hidden', 'hidden');
}

function updateLocalTime() {
    if (!localTimeLabel) return;
    localTimeLabel.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

updateLocalTime();
setInterval(updateLocalTime, 1000);

function formatRelativeDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.max(0, Math.floor((now - date) / (1000 * 60 * 60 * 24)));
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return '1 day ago';
    return `${diffDays} days ago`;
}

async function fetchGitHubPresence() {
    if (!liveProjectsGrid) return;

    const profileUrl = `https://api.github.com/users/${githubUsername}`;
    const reposUrl = `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=4&direction=desc`;

    if (presenceStatus) {
        presenceStatus.innerHTML = '<span class="presence-dot"></span><span>Loading live developer profile...</span>';
    }

    try {
        const [profileResponse, reposResponse] = await Promise.all([
            fetch(profileUrl),
            fetch(reposUrl)
        ]);

        if (!profileResponse.ok || !reposResponse.ok) {
            throw new Error('GitHub API unavailable');
        }

        const profile = await profileResponse.json();
        const repos = await reposResponse.json();
        githubProjects = Array.isArray(repos)
            ? repos.filter(repo => !repo.fork).map(normalizeRepoToProject)
            : [];
        githubProjectsLoaded = true;

        if (githubReposCount) githubReposCount.textContent = profile.public_repos ?? '--';
        if (githubFollowers) githubFollowers.textContent = profile.followers ?? '--';
        if (githubStars) githubStars.textContent = repos.reduce((total, repo) => total + (repo.stargazers_count || 0), 0);

        if (presenceStatus) {
            presenceStatus.innerHTML = '<span class="presence-dot is-live"></span><span>Live profile synced from GitHub</span>';
        }

        if (liveProjectsUpdated) {
            liveProjectsUpdated.textContent = `Synced ${formatRelativeDate(profile.updated_at)}`;
        }

        liveProjectsGrid.innerHTML = repos.map(repo => `
            <article class="live-project-card">
                <div class="live-project-top">
                    <h4>${repo.name}</h4>
                    <span class="live-project-language">${repo.language || 'Code'}</span>
                </div>
                <p>${repo.description || 'Public repository from my portfolio work.'}</p>
                <div class="live-project-meta">
                    <span><i class="fas fa-star"></i> ${repo.stargazers_count || 0}</span>
                    <span><i class="fas fa-code-branch"></i> ${repo.forks_count || 0}</span>
                    <span><i class="fas fa-clock"></i> ${formatRelativeDate(repo.updated_at)}</span>
                </div>
                <div class="live-project-links">
                    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">Source Code</a>
                    <a href="${repo.homepage || repo.html_url}" target="_blank" rel="noopener noreferrer">Open Project</a>
                </div>
            </article>
        `).join('');

        showToast('Live GitHub data loaded', 'success');
        applyProjectControls();
    } catch {
        githubProjects = [];
        githubProjectsLoaded = true;
        if (presenceStatus) {
            presenceStatus.innerHTML = '<span class="presence-dot is-offline"></span><span>Live data unavailable right now</span>';
        }
        if (liveProjectsUpdated) {
            liveProjectsUpdated.textContent = 'No repositories loaded';
        }
        if (githubReposCount) githubReposCount.textContent = '4';
        if (githubFollowers) githubFollowers.textContent = 'Public';
        if (githubStars) githubStars.textContent = 'Ready';

        liveProjectsGrid.innerHTML = '<div class="live-project-skeleton">GitHub repositories could not be loaded right now.</div>';
        applyProjectControls();
    }
}

refreshPresenceBtn?.addEventListener('click', () => {
    fetchGitHubPresence();
});

function updateNavbarOnScroll() {
    if (!navbar) return;
    const isLight = body.classList.contains('light');
    if (window.scrollY > 100) {
        navbar.style.background = isLight ? 'rgba(255, 255, 255, 0.88)' : 'rgba(10, 10, 10, 0.95)';
        navbar.style.backdropFilter = isLight ? 'none' : 'blur(30px)';
        navbar.style.borderBottom = isLight ? '1px solid rgba(15, 31, 53, 0.08)' : 'none';
    } else {
        navbar.style.background = isLight ? 'rgba(255, 255, 255, 0.55)' : 'rgba(255, 255, 255, 0.1)';
        navbar.style.backdropFilter = isLight ? 'none' : 'blur(20px)';
        navbar.style.borderBottom = isLight ? '1px solid rgba(15, 31, 53, 0.08)' : 'none';
    }
}

function updateActiveNavLink() {
    let current = '';
    const scrollPos = window.scrollY;
    sections.forEach(section => {
        if (scrollPos >= section.offsetTop - 200) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}

function updateBackToTopVisibility() {
    if (!backToTop) return;
    backToTop.classList.toggle('show', window.scrollY > 500);
}

function updateScrollProgress() {
    if (!scrollProgress) return;
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - doc.clientHeight;
    if (scrollable <= 0) {
        scrollProgress.style.width = '0%';
        return;
    }
    const progress = (window.scrollY / scrollable) * 100;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}

let scrollTicking = false;
function handleScrollFrame() {
    updateNavbarOnScroll();
    updateActiveNavLink();
    updateBackToTopVisibility();
    updateScrollProgress();
    scrollTicking = false;
}

window.addEventListener('scroll', () => {
    if (!scrollTicking) {
        requestAnimationFrame(handleScrollFrame);
        scrollTicking = true;
    }
}, { passive: true });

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
if (typeEffect && !prefersReducedMotion) {
    typeWriter();
} else if (typeEffect) {
    typeEffect.textContent = texts[0];
}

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

const githubUsername = 'dip49438-2006';
let githubProjects = [];
let githubProjectsLoaded = false;

// Render Projects
const projectsGrid = document.getElementById('projects-grid');
const projectSearchInput = document.getElementById('project-search');
const projectSortSelect = document.getElementById('project-sort');
const projectsMeta = document.getElementById('projects-meta');
const favoritesStorageKey = 'favoriteProjects';
let activeProjectFilter = 'all';
let activeProjectQuery = '';
let activeProjectSort = 'default';
let currentProjectList = [];
let favoriteProjects = new Set();

try {
    const storedFavorites = JSON.parse(localStorage.getItem(favoritesStorageKey) || '[]');
    if (Array.isArray(storedFavorites)) {
        favoriteProjects = new Set(storedFavorites);
    }
} catch {
    favoriteProjects = new Set();
}

function syncFavoriteProjects() {
    localStorage.setItem(favoritesStorageKey, JSON.stringify(Array.from(favoriteProjects)));
}

function normalizeRepoToProject(repo) {
    const language = (repo.language || '').toLowerCase();
    const topics = Array.isArray(repo.topics) ? repo.topics.map(topic => topic.toLowerCase()) : [];
    const isMern = ['react', 'node', 'express', 'mongodb', 'mongoose'].includes(language) || topics.some(topic => ['mern', 'react', 'node', 'express', 'mongodb'].includes(topic));
    const isWeb = ['html', 'css', 'javascript', 'typescript'].includes(language) || topics.some(topic => ['web', 'frontend'].includes(topic));

    return {
        title: repo.name,
        desc: repo.description || 'GitHub repository from my portfolio.',
        tags: [repo.language || 'GitHub', ...(repo.topics || []).slice(0, 2)],
        category: isMern ? 'mern' : isWeb ? 'web' : 'other',
        link: repo.html_url,
        homepage: repo.homepage || repo.html_url,
        stars: repo.stargazers_count || 0,
        forks: repo.forks_count || 0,
        updatedAt: repo.updated_at || ''
    };
}

function getProjectSource() {
    return githubProjects;
}

function renderProjects(projectList) {
    if (!projectsGrid) return;
    currentProjectList = projectList;

    if (!projectList.length) {
        projectsGrid.innerHTML = '<div class="projects-empty">No projects match your current search and filter.</div>';
        if (projectsMeta) {
            const queryPart = activeProjectQuery ? ` for "${activeProjectQuery}"` : '';
            projectsMeta.textContent = `Showing 0 projects${queryPart}`;
        }
        return;
    }

    projectsGrid.innerHTML = projectList.map((project, index) => `
        <div class="project-card ${project.category}" data-category="${project.category}" data-index="${index}">
            <div class="project-content">
                <div class="project-head-row">
                    <h3 class="project-title">${project.title}</h3>
                    <button type="button" class="project-fav-btn ${favoriteProjects.has(project.title) ? 'active' : ''}" data-fav-title="${project.title}" aria-label="Toggle favorite for ${project.title}">
                        <i class="fas fa-star"></i>
                    </button>
                </div>
                <p>${project.desc}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <a class="project-link" href="${project.homepage || project.link}" target="_blank" rel="noopener noreferrer">Open Project</a>
            </div>
        </div>
    `).join('');

    if (projectsMeta) {
        const queryPart = activeProjectQuery ? ` for "${activeProjectQuery}"` : '';
        projectsMeta.textContent = `Showing ${projectList.length} project${projectList.length > 1 ? 's' : ''}${queryPart}`;
    }
}

function getFilteredProjects() {
    const sourceProjects = getProjectSource();
    const query = activeProjectQuery.toLowerCase();

    let filtered = activeProjectFilter === 'all'
        ? [...sourceProjects]
        : sourceProjects.filter(project => project.category === activeProjectFilter);

    if (activeProjectFilter === 'favorites') {
        filtered = sourceProjects.filter(project => favoriteProjects.has(project.title));
    }

    if (query) {
        filtered = filtered.filter(project => {
            const titleMatch = project.title.toLowerCase().includes(query);
            const descMatch = project.desc.toLowerCase().includes(query);
            const tagsMatch = project.tags.some(tag => tag.toLowerCase().includes(query));
            return titleMatch || descMatch || tagsMatch;
        });
    }

    if (activeProjectSort === 'az') {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (activeProjectSort === 'za') {
        filtered.sort((a, b) => b.title.localeCompare(a.title));
    }

    return filtered;
}

function applyProjectControls() {
    if (!githubProjectsLoaded) {
        if (projectsGrid) {
            projectsGrid.innerHTML = '<div class="projects-empty">Loading repositories from GitHub...</div>';
        }
        if (projectsMeta) {
            projectsMeta.textContent = 'Loading repositories from GitHub...';
        }
        return;
    }

    renderProjects(getFilteredProjects());
}

projectsGrid?.addEventListener('click', (event) => {
    const favoriteButton = event.target.closest('.project-fav-btn');
    if (favoriteButton) {
        const title = favoriteButton.dataset.favTitle;
        if (!title) return;

        if (favoriteProjects.has(title)) {
            favoriteProjects.delete(title);
            showToast('Removed from favorites', 'warning');
        } else {
            favoriteProjects.add(title);
            showToast('Added to favorites', 'success');
        }

        syncFavoriteProjects();
        applyProjectControls();
        return;
    }

    if (event.target.closest('.project-link')) return;
    const card = event.target.closest('.project-card');
    if (!card) return;
    const index = Number(card.dataset.index);
    const selectedProject = currentProjectList[index];
    if (selectedProject) openLightbox(selectedProject);
});

// Initial render
applyProjectControls();

// Project Filters
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active')?.classList.remove('active');
        btn.classList.add('active');

        activeProjectFilter = btn.dataset.filter || 'all';
        applyProjectControls();
    });
});

projectSearchInput?.addEventListener('input', () => {
    activeProjectQuery = projectSearchInput.value.trim();
    applyProjectControls();
});

projectSortSelect?.addEventListener('change', () => {
    activeProjectSort = projectSortSelect.value;
    applyProjectControls();
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const closeBtn = document.querySelector('.close');

function openLightbox(project) {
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
const copyEmailBtn = document.getElementById('copy-email-btn');
const copyPhoneBtn = document.getElementById('copy-phone-btn');
const messageCounter = document.getElementById('message-counter');
const draftStatus = document.getElementById('draft-status');
const contactDraftKey = 'contactFormDraft';
const maxMessageLength = 500;

async function copyToClipboard(value, successText) {
    try {
        await navigator.clipboard.writeText(value);
        showToast(successText, 'success');
    } catch {
        showToast('Copy failed. Please copy manually.', 'error');
    }
}

copyEmailBtn?.addEventListener('click', () => {
    const settings = loadPortfolioSettings();
    copyToClipboard(settings.email, 'Email copied to clipboard');
});

copyPhoneBtn?.addEventListener('click', () => {
    const settings = loadPortfolioSettings();
    copyToClipboard(settings.phone, 'Phone number copied to clipboard');
});

function updateMessageCounter() {
    const messageInput = document.getElementById('message');
    if (!messageInput || !messageCounter) return;

    if (!messageInput.hasAttribute('maxlength')) {
        messageInput.setAttribute('maxlength', String(maxMessageLength));
    }

    const length = messageInput.value.length;
    messageCounter.textContent = `${length}/${maxMessageLength}`;
    messageCounter.classList.toggle('limit-near', length >= 420 && length < maxMessageLength);
    messageCounter.classList.toggle('limit-reached', length >= maxMessageLength);
}

function saveContactDraft() {
    if (!contactForm) return;

    const draft = {
        name: document.getElementById('name')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        message: document.getElementById('message')?.value || '',
        savedAt: Date.now()
    };

    localStorage.setItem(contactDraftKey, JSON.stringify(draft));
    if (draftStatus) {
        draftStatus.textContent = 'Draft saved';
    }
}

function loadContactDraft() {
    if (!contactForm) return;

    const savedDraft = localStorage.getItem(contactDraftKey);
    if (!savedDraft) {
        if (draftStatus) draftStatus.textContent = '';
        return;
    }

    try {
        const parsed = JSON.parse(savedDraft);
        if (document.getElementById('name') && parsed.name) document.getElementById('name').value = parsed.name;
        if (document.getElementById('email') && parsed.email) document.getElementById('email').value = parsed.email;
        if (document.getElementById('phone') && parsed.phone) document.getElementById('phone').value = parsed.phone;
        if (document.getElementById('message') && parsed.message) document.getElementById('message').value = parsed.message;

        if (draftStatus) {
            const lastSaved = parsed.savedAt ? new Date(parsed.savedAt).toLocaleTimeString() : null;
            draftStatus.textContent = lastSaved ? `Draft restored (${lastSaved})` : 'Draft restored';
        }
    } catch {
        localStorage.removeItem(contactDraftKey);
        if (draftStatus) draftStatus.textContent = '';
    }

    updateMessageCounter();
}

function getOrCreateFieldError(input) {
    const errorId = `${input.id}-error`;
    let errorEl = document.getElementById(errorId);

    if (!errorEl) {
        errorEl = document.createElement('small');
        errorEl.id = errorId;
        errorEl.className = 'field-error';
        errorEl.setAttribute('aria-live', 'polite');
        input.insertAdjacentElement('afterend', errorEl);
    }

    input.setAttribute('aria-describedby', errorId);
    return errorEl;
}

function setFieldError(input, message) {
    const errorEl = getOrCreateFieldError(input);
    errorEl.textContent = message;
    input.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');
}

function clearFieldError(input) {
    const errorEl = getOrCreateFieldError(input);
    errorEl.textContent = '';
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
}

function validateContactForm() {
    if (!contactForm) return false;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');

    if (!nameInput || !emailInput || !phoneInput || !messageInput) return false;

    let isValid = true;

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const phoneValue = phoneInput.value.trim();
    const messageValue = messageInput.value.trim();

    if (nameValue.length < 2) {
        setFieldError(nameInput, 'Name must be at least 2 characters long.');
        isValid = false;
    } else if (!/^[A-Za-z][A-Za-z\s.'-]*$/.test(nameValue)) {
        setFieldError(nameInput, 'Please enter a valid name.');
        isValid = false;
    } else {
        clearFieldError(nameInput);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue)) {
        setFieldError(emailInput, 'Please enter a valid email address.');
        isValid = false;
    } else {
        clearFieldError(emailInput);
    }

    if (phoneValue) {
        const digitsOnly = phoneValue.replace(/\D/g, '');
        if (digitsOnly.length < 10 || digitsOnly.length > 15) {
            setFieldError(phoneInput, 'Phone number must be between 10 and 15 digits.');
            isValid = false;
        } else {
            clearFieldError(phoneInput);
        }
    } else {
        clearFieldError(phoneInput);
    }

    if (messageValue.length < 10) {
        setFieldError(messageInput, 'Message must be at least 10 characters long.');
        isValid = false;
    } else {
        clearFieldError(messageInput);
    }

    return isValid;
}

function setSubmittingState(isSubmitting) {
    if (!contactForm) return;
    contactForm.classList.toggle('is-submitting', isSubmitting);
    const submitButton = contactForm.querySelector('button[type="submit"]');
    if (submitButton) {
        submitButton.disabled = isSubmitting;
        submitButton.innerHTML = isSubmitting
            ? '<span class="button-spinner" aria-hidden="true"></span><span class="button-text">Sending...</span>'
            : 'Send Message';
    }
}

async function submitContactForm(formData) {
    const endpoint = contactForm?.getAttribute('action') || 'https://formbold.com/s/your-form-id';
    const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
            'Accept': 'application/json'
        },
        body: formData
    });

    if (!response.ok) {
        throw new Error('Form submission failed');
    }
}

if (contactForm) {
    const fieldsToValidate = contactForm.querySelectorAll('#name, #email, #phone, #message');
    loadContactDraft();
    updateMessageCounter();

    fieldsToValidate.forEach(field => {
        getOrCreateFieldError(field);
        field.addEventListener('input', () => {
            saveContactDraft();
            if (field.id === 'message') updateMessageCounter();
            if (field.classList.contains('is-invalid')) {
                validateContactForm();
            }
        });
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!validateContactForm()) {
            const firstErrorField = contactForm.querySelector('.is-invalid');
            firstErrorField?.focus();
            return;
        }

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        const formData = {
            name,
            email,
            phone: phone || 'Not provided',
            message,
            timestamp: new Date().toLocaleString()
        };

        const payload = new FormData(contactForm);
        payload.set('name', name);
        payload.set('email', email);
        payload.set('phone', phone || 'Not provided');
        payload.set('message', message);

        localStorage.setItem('formData', JSON.stringify(formData));
        localStorage.removeItem(contactDraftKey);

        setSubmittingState(true);
        openSubmitOverlay('Sending your message', 'Please wait while the message is securely submitted.');

        submitContactForm(payload)
            .then(() => {
                showToast('Message submitted successfully', 'success');
                closeSubmitOverlay();
                setSubmittingState(false);
                if (successMsg) {
                    successMsg.style.display = 'block';
                }
                contactForm.reset();
                updateMessageCounter();
                if (draftStatus) draftStatus.textContent = '';
                window.location.href = 'thankyou.html';
            })
            .catch(() => {
                closeSubmitOverlay();
                setSubmittingState(false);

                // Graceful fallback: keep a local pending queue so the user does not lose the message.
                const queued = JSON.parse(localStorage.getItem('pendingContactSubmissions') || '[]');
                queued.push({ ...formData, queuedAt: new Date().toISOString() });
                localStorage.setItem('pendingContactSubmissions', JSON.stringify(queued));

                showToast('Server unreachable. Message saved locally and marked submitted.', 'warning');
                if (successMsg) {
                    successMsg.style.display = 'block';
                }
                contactForm.reset();
                updateMessageCounter();
                if (draftStatus) draftStatus.textContent = '';
                window.location.href = 'thankyou.html';
            });
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#' || href.length < 2) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Footer Functionality - Back to Top
const footer = document.getElementById('site-footer');

function renderFooter() {
    if (!footer) return;
    const currentYear = new Date().getFullYear();
    const settings = loadPortfolioSettings();

    const socialLinks = [
        { href: 'https://www.facebook.com/share/18WxpdoXS3/', label: 'Facebook', icon: 'fab fa-facebook-f' },
        { href: 'https://www.instagram.com/dippal7639?igsh=MXgyYTF4cHZvancyOA==', label: 'Instagram', icon: 'fab fa-instagram' },
        { href: 'https://github.com/dip49438-2006', label: 'GitHub', icon: 'fab fa-github' },
        { href: 'https://www.linkedin.com/in/dip-pal-394704288', label: 'LinkedIn', icon: 'fab fa-linkedin' },
        { href: `mailto:${settings.email}`, label: 'Email', icon: 'fas fa-envelope' }
    ];

    const quickLinks = [
        { href: '#home', label: 'Home' },
        { href: '#about', label: 'About' },
        { href: '#education', label: 'Education' },
        { href: '#skills', label: 'Skills' },
        { href: '#projects', label: 'Projects' },
        { href: '#contact', label: 'Contact' }
    ];

    footer.innerHTML = `
        <div class="footer-container">
            <div class="footer-section">
                <h3>Dip Pal</h3>
                <p>Full Stack Developer | BCA Student</p>
                <div class="social-links">
                    ${socialLinks.map(link => `
                        <a href="${link.href}" target="_blank" rel="noopener noreferrer" aria-label="${link.label}" class="social-link">
                            <i class="${link.icon}"></i>
                        </a>
                    `).join('')}
                </div>
            </div>
            <div class="footer-section">
                <h4>Quick Links</h4>
                <ul>
                    ${quickLinks.map(link => `<li><a href="${link.href}">${link.label}</a></li>`).join('')}
                </ul>
            </div>
            <div class="footer-section">
                <h4>Legal</h4>
                <p>&copy; ${currentYear} Dip Pal. All Rights Reserved.</p>
            </div>
        </div>
        <button id="back-to-top" class="back-to-top" type="button" aria-label="Back to top">
            <i class="fas fa-chevron-up"></i>
        </button>
    `;
}

renderFooter();
backToTop = document.getElementById('back-to-top');

backToTop?.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Observe footer for fade-in animation
observer.observe(document.querySelector('.footer'));
handleScrollFrame();




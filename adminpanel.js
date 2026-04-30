const authKey = 'portfolioAdminAuth';
        const settingsKey = 'portfolioAdminSettings';
        const THEME_KEY = 'portfolioAdminTheme';

        const form = document.getElementById('admin-dashboard-form');
        const statusText = document.getElementById('save-status');
        const educationWrap = document.getElementById('education-wrap');
        const skillsWrap = document.getElementById('skills-wrap');
        const logoutBtn = document.getElementById('admin-logout');
        const resetBtn = document.getElementById('reset-defaults');
        const addEducationBtn = document.getElementById('add-education');
        const addSkillBtn = document.getElementById('add-skill');
        const cvUploadInput = document.getElementById('cv-upload');
        const clearCvUploadBtn = document.getElementById('clear-cv-upload');
        const cvUploadStatus = document.getElementById('cv-upload-status');
        const themeToggle = document.getElementById('theme-toggle');
        const loader = document.getElementById('loader');
        const loaderText = document.getElementById('loader-text');

        let currentEducation = [];
        let currentSkills = [];
        let currentCvDataUrl = '';

        function setTheme(mode) {
            document.body.setAttribute('data-theme', mode);
            localStorage.setItem(THEME_KEY, mode);
            themeToggle.setAttribute('aria-label', mode === 'light' ? 'Use dark mode' : 'Use light mode');
        }

        function getTheme() {
            const stored = localStorage.getItem(THEME_KEY);
            if (stored === 'light' || stored === 'dark') return stored;
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }

        function showLoader(message) {
            if (message) loaderText.textContent = message;
            loader.hidden = false;
        }

        function hideLoader() {
            loader.hidden = true;
        }

        setTheme(getTheme());

        themeToggle.addEventListener('click', () => {
            const nextTheme = document.body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            setTheme(nextTheme);
        });

        if (sessionStorage.getItem(authKey) !== 'true') {
            showLoader('No admin session found. Redirecting...');
            setTimeout(() => {
                window.location.href = 'admin.html';
            }, 420);
        }

        function getDefaults() {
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

        function loadSettings() {
            const defaults = getDefaults();

            try {
                const stored = JSON.parse(localStorage.getItem(settingsKey) || '{}');
                const education = Array.isArray(stored.education) && stored.education.length ? stored.education : defaults.education;
                const skills = Array.isArray(stored.skills) && stored.skills.length ? stored.skills : defaults.skills;

                return {
                    ...defaults,
                    ...stored,
                    cvHref: typeof stored.cvHref === 'string' && stored.cvHref.trim()
                        ? stored.cvHref.replace('./DIP%20PAL_CV.pdf', './assets/DIP%20PAL_CV.pdf')
                        : defaults.cvHref,
                    cvDataUrl: typeof stored.cvDataUrl === 'string' ? stored.cvDataUrl : '',
                    education: education.map((entry) => ({
                        title: typeof entry?.title === 'string' ? entry.title : '',
                        meta: typeof entry?.meta === 'string' ? entry.meta : '',
                        description: typeof entry?.description === 'string' ? entry.description : ''
                    })),
                    skills: skills.map((entry) => ({
                        name: typeof entry?.name === 'string' ? entry.name : '',
                        level: Number.isFinite(Number(entry?.level)) ? Number(entry.level) : 0
                    }))
                };
            } catch {
                return defaults;
            }
        }

        function renderDynamicFields() {
            educationWrap.innerHTML = '';
            skillsWrap.innerHTML = '';

            currentEducation.forEach((item, i) => {
                educationWrap.insertAdjacentHTML('beforeend', `
                    <article class="edu-item">
                        <div class="item-head">
                            <p class="mini">Education Card ${i + 1}</p>
                            <button type="button" class="btn btn-danger" data-remove-edu="${i}">Remove</button>
                        </div>
                        <div class="fields">
                            <div class="field">
                                <label for="edu-title-${i}">Title</label>
                                <input id="edu-title-${i}" type="text" maxlength="80" value="${(item.title || '').replace(/"/g, '&quot;')}" data-edu-field="title" data-edu-index="${i}">
                            </div>
                            <div class="field">
                                <label for="edu-meta-${i}">Meta</label>
                                <input id="edu-meta-${i}" type="text" maxlength="140" value="${(item.meta || '').replace(/"/g, '&quot;')}" data-edu-field="meta" data-edu-index="${i}">
                            </div>
                            <div class="field-wide">
                                <label for="edu-desc-${i}">Description</label>
                                <textarea id="edu-desc-${i}" data-edu-field="description" data-edu-index="${i}">${item.description || ''}</textarea>
                            </div>
                        </div>
                    </article>
                `);
            });

            currentSkills.forEach((item, i) => {
                skillsWrap.insertAdjacentHTML('beforeend', `
                    <article class="skill-item">
                        <div class="item-head">
                            <p class="mini">Skill ${i + 1}</p>
                            <button type="button" class="btn btn-danger" data-remove-skill="${i}">Remove</button>
                        </div>
                        <div class="skill-row">
                            <div class="field">
                                <label for="skill-name-${i}">Skill Name</label>
                                <input id="skill-name-${i}" type="text" maxlength="60" value="${(item.name || '').replace(/"/g, '&quot;')}" data-skill-field="name" data-skill-index="${i}">
                            </div>
                            <div class="field">
                                <label for="skill-level-${i}">Level %</label>
                                <input id="skill-level-${i}" type="number" min="0" max="100" value="${Number(item.level || 0)}" data-skill-field="level" data-skill-index="${i}">
                            </div>
                        </div>
                    </article>
                `);
            });
        }

        function fillForm(settings) {
            document.getElementById('cv-href').value = settings.cvHref || '';
            document.getElementById('cv-download-name').value = settings.cvDownloadName || '';
            document.getElementById('hero-first-name').value = settings.heroFirstName || '';
            document.getElementById('hero-last-name').value = settings.heroLastName || '';
            document.getElementById('hero-subtitle').value = settings.heroSubtitle || '';
            document.getElementById('about-line-1').value = settings.aboutLine1 || '';
            document.getElementById('about-line-2').value = settings.aboutLine2 || '';
            document.getElementById('birthday').value = settings.birthday || '';
            document.getElementById('location').value = settings.location || '';
            document.getElementById('postal-code').value = settings.postalCode || '';
            document.getElementById('email').value = settings.email || '';
            document.getElementById('phone').value = settings.phone || '';
            document.getElementById('social-facebook').value = settings.socialFacebook || '';
            document.getElementById('social-instagram').value = settings.socialInstagram || '';
            document.getElementById('social-github').value = settings.socialGithub || '';
            document.getElementById('social-linkedin').value = settings.socialLinkedin || '';
            currentCvDataUrl = settings.cvDataUrl || '';
            cvUploadStatus.textContent = currentCvDataUrl ? 'Uploaded CV is active. Save to keep using it.' : 'No uploaded CV selected.';
            cvUploadInput.value = '';

            currentEducation = settings.education.length ? settings.education : [{ title: '', meta: '', description: '' }];
            currentSkills = settings.skills.length ? settings.skills : [{ name: '', level: 70 }];
            renderDynamicFields();
        }

        function collectFormData() {
            const education = currentEducation
                .map((item) => ({
                    title: (item.title || '').trim(),
                    meta: (item.meta || '').trim(),
                    description: (item.description || '').trim()
                }))
                .filter((item) => item.title || item.meta || item.description);

            const skills = currentSkills
                .map((item) => ({
                    name: (item.name || '').trim(),
                    level: Number.isFinite(Number(item.level)) ? Math.min(100, Math.max(0, Number(item.level))) : 0
                }))
                .filter((item) => item.name);

            return {
                cvHref: document.getElementById('cv-href').value.trim(),
                cvDataUrl: currentCvDataUrl,
                cvDownloadName: document.getElementById('cv-download-name').value.trim(),
                heroFirstName: document.getElementById('hero-first-name').value.trim(),
                heroLastName: document.getElementById('hero-last-name').value.trim(),
                heroSubtitle: document.getElementById('hero-subtitle').value.trim(),
                aboutLine1: document.getElementById('about-line-1').value.trim(),
                aboutLine2: document.getElementById('about-line-2').value.trim(),
                birthday: document.getElementById('birthday').value.trim(),
                location: document.getElementById('location').value.trim(),
                postalCode: document.getElementById('postal-code').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                socialFacebook: document.getElementById('social-facebook').value.trim(),
                socialInstagram: document.getElementById('social-instagram').value.trim(),
                socialGithub: document.getElementById('social-github').value.trim(),
                socialLinkedin: document.getElementById('social-linkedin').value.trim(),
                education,
                skills
            };
        }

        function showStatus(message, variant) {
            statusText.textContent = message;
            statusText.className = variant ? `status ${variant}` : 'status';
        }

        function fileToDataUrl(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
                reader.onerror = () => reject(new Error('File read failed'));
                reader.readAsDataURL(file);
            });
        }

        educationWrap.addEventListener('input', (event) => {
            const target = event.target;
            const field = target.getAttribute('data-edu-field');
            const index = Number(target.getAttribute('data-edu-index'));
            if (!field || !Number.isInteger(index) || !currentEducation[index]) return;
            currentEducation[index][field] = target.value;
        });

        skillsWrap.addEventListener('input', (event) => {
            const target = event.target;
            const field = target.getAttribute('data-skill-field');
            const index = Number(target.getAttribute('data-skill-index'));
            if (!field || !Number.isInteger(index) || !currentSkills[index]) return;
            currentSkills[index][field] = field === 'level' ? Number(target.value) : target.value;
        });

        educationWrap.addEventListener('click', (event) => {
            const removeIndex = Number(event.target.getAttribute('data-remove-edu'));
            if (!Number.isInteger(removeIndex)) return;
            currentEducation = currentEducation.filter((_, index) => index !== removeIndex);
            if (!currentEducation.length) currentEducation.push({ title: '', meta: '', description: '' });
            renderDynamicFields();
        });

        skillsWrap.addEventListener('click', (event) => {
            const removeIndex = Number(event.target.getAttribute('data-remove-skill'));
            if (!Number.isInteger(removeIndex)) return;
            currentSkills = currentSkills.filter((_, index) => index !== removeIndex);
            if (!currentSkills.length) currentSkills.push({ name: '', level: 70 });
            renderDynamicFields();
        });

        addEducationBtn.addEventListener('click', () => {
            currentEducation.push({ title: '', meta: '', description: '' });
            renderDynamicFields();
        });

        addSkillBtn.addEventListener('click', () => {
            currentSkills.push({ name: '', level: 70 });
            renderDynamicFields();
        });

        cvUploadInput.addEventListener('change', async () => {
            const file = cvUploadInput.files?.[0];
            if (!file) return;

            const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
            if (!isPdf) {
                cvUploadInput.value = '';
                showStatus('Please upload a PDF file only.', 'error');
                return;
            }

            if (file.size > 3 * 1024 * 1024) {
                cvUploadInput.value = '';
                showStatus('PDF is too large. Keep it under 3 MB for local storage.', 'error');
                return;
            }

            showLoader('Processing uploaded CV...');
            try {
                currentCvDataUrl = await fileToDataUrl(file);
                const downloadNameInput = document.getElementById('cv-download-name');
                if (!downloadNameInput.value.trim()) {
                    downloadNameInput.value = file.name;
                }
                cvUploadStatus.textContent = `Selected: ${file.name}. Click Save Changes.`;
                showStatus('CV file selected. Save changes to apply it on website.', 'ok');
            } catch {
                currentCvDataUrl = '';
                cvUploadInput.value = '';
                showStatus('Could not read selected file. Try again.', 'error');
            } finally {
                hideLoader();
            }
        });

        clearCvUploadBtn.addEventListener('click', () => {
            currentCvDataUrl = '';
            cvUploadInput.value = '';
            cvUploadStatus.textContent = 'No uploaded CV selected.';
            showStatus('Uploaded CV removed. Save changes to use URL field instead.', 'ok');
        });

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const data = collectFormData();

            if (!data.email || !data.phone || !data.aboutLine1) {
                showStatus('Please fill at least Gmail, phone, and first about line.', 'error');
                return;
            }

            if (!data.education.length || !data.skills.length) {
                showStatus('Add at least one education item and one skill before saving.', 'error');
                return;
            }

            showLoader('Saving admin settings...');
            setTimeout(() => {
                localStorage.setItem(settingsKey, JSON.stringify(data));
                hideLoader();
                showStatus('Saved. Open portfolio to see updated content.', 'ok');
            }, 380);
        });

        resetBtn.addEventListener('click', () => {
            showLoader('Restoring default values...');
            const defaults = getDefaults();
            setTimeout(() => {
                localStorage.setItem(settingsKey, JSON.stringify(defaults));
                fillForm(defaults);
                hideLoader();
                showStatus('Defaults restored and saved.', 'ok');
            }, 360);
        });

        logoutBtn.addEventListener('click', () => {
            showLoader('Signing out...');
            sessionStorage.removeItem(authKey);
            setTimeout(() => {
                window.location.href = 'admin.html';
            }, 380);
        });

        window.addEventListener('load', () => {
            fillForm(loadSettings());
            setTimeout(hideLoader, 360);
        });

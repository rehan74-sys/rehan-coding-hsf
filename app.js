import content from './content.js';

class AcademyApp {
    constructor() {
        this.appRef = document.getElementById('app');
        this.currentLang = localStorage.getItem('lang') || null;
        this.currentView = this.currentLang ? 'dashboard' : 'lang-select';
        this.selectedCourse = null;
        this.selectedLesson = null;
        this.selectedCategory = null;
        this.lastSolvedLevel = -1; // To track and only alert once per level

        this.init();
    }

    init() {
        this.render();
    }

    setLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('lang', lang);
        this.currentView = 'dashboard';
        this.render();
    }

    navigate(view, data = null, extra = null) {
        this.currentView = view;
        if (view === 'course') {
            this.selectedCourse = data;
            this.selectedCategory = extra; // Set category if provided
        }
        if (view === 'lesson') {
            this.selectedLesson = data;
            this.lastSolvedLevel = -1; // Reset for new lesson
        }
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    render() {
        this.appRef.innerHTML = '';

        switch (this.currentView) {
            case 'lang-select':
                this.renderLangSelect();
                break;
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'course':
                this.renderCourse();
                break;
            case 'lesson':
                this.renderLesson();
                break;
        }
    }

    renderLangSelect() {
        const view = document.createElement('div');
        view.className = 'lang-view animate-fade';
        view.innerHTML = `
            <div class="hero-box">
                <h1 class="hero-title">Select Language / भाषा चुनें</h1>
                <p class="hero-sub">Choose your preferred language to start the journey.</p>
                <div class="lang-buttons">
                    <button class="btn-lang" id="btn-en">English</button>
                    <button class="btn-lang" id="btn-hi">हिंदी (Hindi)</button>
                </div>
            </div>
        `;

        this.appRef.appendChild(view);

        document.getElementById('btn-en').onclick = () => this.setLanguage('en');
        document.getElementById('btn-hi').onclick = () => this.setLanguage('hi');
    }

    renderDashboard() {
        const langData = content[this.currentLang];
        const view = document.createElement('div');
        view.className = 'dashboard animate-fade';

        let courseCards = langData.courses.map(course => `
            <div class="course-card" onclick="window.app.navigate('course', '${course.id}')">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <button class="btn-start">${langData.startLearning}</button>
            </div>
        `).join('');

        view.innerHTML = `
            <header class="nav-header">
                <h2>WebDev Academy</h2>
                <button class="back-btn" onclick="localStorage.clear(); location.reload();">Change Language</button>
            </header>
            <div class="hero-box">
                <h1 class="hero-title">${langData.welcomeTitle}</h1>
                <p class="hero-sub">${langData.welcomeSub}</p>
            </div>
            <div class="course-grid">
                ${courseCards}
            </div>
        `;

        this.appRef.appendChild(view);
    }

    renderCourse() {
        const langData = content[this.currentLang];
        const course = langData.courses.find(c => c.id === this.selectedCourse);

        const view = document.createElement('div');
        view.className = 'lesson-container animate-fade';

        const categorizedCourses = ['all-tags', 'all-css', 'all-js'];

        if (categorizedCourses.includes(this.selectedCourse)) {
            if (!this.selectedCategory) {
                // Category selection view
                let categoryCards = course.lessons.map((cat) => `
                    <div class="course-card" onclick="window.app.navigate('course', '${this.selectedCourse}', '${cat.id}')">
                        <h3>${cat.title}</h3>
                        <p>${cat.description}</p>
                    </div>
                `).join('');

                view.innerHTML = `
                    <button class="back-btn" onclick="window.app.navigate('dashboard')">← Dashboard</button>
                    <h1 style="margin: 1.5rem 0">${course.title}</h1>
                    <div class="course-grid">
                        ${categoryCards}
                    </div>
                `;
            } else {
                // Specific category list view
                const category = course.lessons.find(cat => cat.id === this.selectedCategory);
                let tagList = category.tags.map((tag, index) => {
                    const goalPreview = tag.goal.split('\n')[0].replace(/</g, '&lt;').replace(/>/g, '&gt;');
                    return `
                        <div class="tag-list-item">
                            <div class="tag-header">
                                <span class="tag-name">${goalPreview}</span>
                                <span class="tag-title">${tag.title}</span>
                            </div>
                            <p class="tag-desc">${tag.explanation}</p>
                            <div class="tag-practice-link" onclick="window.app.navigate('lesson', {catId: '${category.id}', tagIndex: ${index}})">Practice this →</div>
                        </div>
                    `;
                }).join('');

                view.innerHTML = `
                    <button class="back-btn" onclick="window.app.navigate('course', '${this.selectedCourse}', null)">← Back to Categories</button>
                    <h1 style="margin: 3.5rem 0 1rem">${category.title}</h1>
                    <p style="margin-bottom: 2rem; color: var(--text-muted)">${category.description}</p>
                    <div class="tag-list-view">
                        ${tagList}
                    </div>
                `;
            }
        } else {
            let lessonList = course.lessons.map((lesson, index) => `
                <div class="course-card" onclick="window.app.navigate('lesson', ${index})">
                    <h3>${lesson.title}</h3>
                    <p>Click to start this lesson</p>
                </div>
            `).join('');

            view.innerHTML = `
                <button class="back-btn" onclick="window.app.navigate('dashboard')">← Dashboard</button>
                <h1 style="margin: 1.5rem 0">${course.title}</h1>
                <div class="course-grid">
                    ${lessonList}
                </div>
            `;
        }

        this.appRef.appendChild(view);
    }

    renderLesson() {
        const langData = content[this.currentLang];
        const course = langData.courses.find(c => c.id === this.selectedCourse);

        let lesson;
        let isLastLesson;
        let backTo;

        const categorizedCourses = ['all-tags', 'all-css', 'all-js'];

        if (categorizedCourses.includes(this.selectedCourse) && typeof this.selectedLesson === 'object') {
            const category = course.lessons.find(cat => cat.id === this.selectedLesson.catId);
            lesson = category.tags[this.selectedLesson.tagIndex];
            isLastLesson = this.selectedLesson.tagIndex === category.tags.length - 1;
            backTo = `window.app.navigate('course', '${this.selectedCourse}', '${category.id}')`;
        } else {
            lesson = course.lessons[this.selectedLesson];
            isLastLesson = this.selectedLesson === course.lessons.length - 1;
            backTo = `window.app.navigate('course', '${course.id}')`;
        }

        const view = document.createElement('div');
        view.className = 'lesson-container animate-fade';

        // Robust property handling for categorized lessons
        const contentText = lesson.content || lesson.explanation || "No description provided.";
        const practiceText = lesson.practice || (lesson.goal ? (this.currentLang === 'hi' ? 'Niche diya gaya code type karein:' : 'Type the code shown below:') : null);

        const practiceHtml = practiceText ? `
            <div class="practice-box">
                <h4 style="margin-bottom: 0.5rem; color: var(--primary)">TASK / कार्य:</h4>
                <p style="margin-bottom: 1rem">${practiceText}</p>
                
                ${lesson.goal ? `
                <div class="goal-box">
                    <span class="goal-label">${langData.typeThis || (this.currentLang === 'hi' ? 'Yeh Code Type Karein:' : 'Type This Code:')}</span>
                    <code>${lesson.goal.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>')}</code>
                </div>` : ''}
            </div>
            <div class="explanation-box">
                <span class="explanation-title">${langData.explanationTitle || 'EXPLANATION:'}</span>
                <p class="explanation-text">${lesson.explanation || 'Type the code to see the result.'}</p>
            </div>` : '';

        view.innerHTML = `
            <button class="back-btn" onclick="${backTo}">← Back</button>
            <div class="lesson-content">
                <h2 style="margin-bottom: 1.5rem">${lesson.title}</h2>
                <p style="font-size: 1.1rem; line-height: 1.6; color: var(--text-muted)">
                    ${contentText}
                </p>

                ${practiceHtml}

                <div class="playground">
                    <div class="editor-wrapper">
                        <div class="pane-header">
                            <div class="pane-label">Editor</div>
                            <button id="btn-run" class="btn-run">${langData.runCode || 'Run'}</button>
                        </div>
                        <textarea id="code-editor" spellcheck="false" placeholder="Type your code here...">${lesson.initialCode || ''}</textarea>
                    </div>
                    <div class="preview-wrapper">
                        <div class="pane-header">
                            <div class="pane-label">Preview</div>
                        </div>
                        <iframe id="preview-screen"></iframe>
                    </div>
                </div>

                <div class="next-area">
                    <button id="btn-next" class="btn-next hidden">${langData.nextLesson} →</button>
                </div>
            </div>
        `;

        this.appRef.appendChild(view);

        const editor = document.getElementById('code-editor');
        const preview = document.getElementById('preview-screen');
        const nextBtn = document.getElementById('btn-next');
        const runBtn = document.getElementById('btn-run');

        if (!editor || !preview) return;

        const executeCode = (isManual = false) => {
            const code = editor.value;
            const doc = preview.contentDocument || preview.contentWindow.document;

            // Visual feedback
            const editorWrapper = document.querySelector('.editor-wrapper');
            const previewWrapper = document.querySelector('.preview-wrapper');
            if (editorWrapper) editorWrapper.classList.add('executing');
            if (previewWrapper) previewWrapper.classList.add('executing');
            setTimeout(() => {
                if (editorWrapper) editorWrapper.classList.remove('executing');
                if (previewWrapper) previewWrapper.classList.remove('executing');
            }, 500);

            doc.open();

            if (this.selectedCourse === 'html') {
                doc.write(code);
            } else if (this.selectedCourse === 'css' || this.selectedCourse === 'all-css') {
                // Determine targeted element based on lesson goal or title
                const goal = (lesson.goal || "").toLowerCase();
                let targetedHtml = '';

                if (goal.includes('.image') || goal.includes('background')) {
                    targetedHtml = `
                        <div class="image-container zoom-box">
                            <img class="image" src="https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80" alt="Plain Abstract Background">
                        </div>
                    `;
                } else if (goal.includes('.btn') || goal.includes('button')) {
                    targetedHtml = '<button class="btn">Button</button>';
                } else {
                    // Default to a simple div with all common practice classes
                    // Starts completely empty/invisible until styled by the user
                    targetedHtml = '<div class="box loader square circle ball rect triangle heart sliding-bg gradient-bg card"></div>';
                }

                doc.write(`
                    <style>
                        body { 
                            margin: 0; 
                            padding: 20px; 
                            font-family: 'Inter', sans-serif; 
                            background: #f8fafc; 
                            color: #1e293b;
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;
                            min-height: 200px;
                            gap: 20px;
                        }
                        
                        /* Minimal base styles that don't override user's design */
                        .box, .circle, .card, .heart, .rect, .triangle, .loader, .square { 
                            transition: all 0.3s; 
                            position: relative; 
                            width: 100px; 
                            height: 100px; 
                            background: #e2e8f0; /* Visible plain gray */
                            border-radius: 8px;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                        }
                        
                        /* Reset some specific ones if needed */
                        .heart { width: 100px; height: 90px; background: none; } 
                        .image-container { position: relative; width: 200px; height: 150px; overflow: hidden; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); background: none; }
                        .image { width: 100%; height: 100%; object-fit: cover; }
                        
                        /* Base styles for buttons if they are being practiced */
                        .btn { padding: 8px 16px; border: 1px solid #ccc; border-radius: 4px; background: #eee; cursor: pointer; }

                        /* User's code goes here - SHOULD OVERRIDE ALMOST EVERYTHING */
                        ${code}
                    </style>
                    <div id="preview-container">
                        ${targetedHtml}
                    </div>
                `);
            } else {
                // For JS: Inject a small console UI and redirect console.log
                const jsWrapper = `
                    <style>
                        body { background: #0f172a; color: #e2e8f0; font-family: 'Courier New', monospace; padding: 15px; margin: 0; }
                        #console-out { border-top: 1px solid #334155; margin-top: 15px; padding-top: 10px; font-size: 0.9rem; height: 120px; overflow-y: auto; }
                        .log-entry { margin-bottom: 5px; border-bottom: 1px solid #1e293b; padding-bottom: 3px; }
                        .log-success { color: #10b981; }
                        .log-error { color: #f43f5e; }
                        .log-info { color: #3b82f6; }
                        .status-badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; background: #334155; margin-bottom: 10px; }
                    </style>
                    <div id="js-ui">
                        <div class="status-badge" id="status">Ready</div><br>
                        <strong>Console Output:</strong>
                        <div id="console-out"></div>
                    </div>
                    <script>
                        (function() {
                            const output = document.getElementById('console-out');
                            const status = document.getElementById('status');
                            function log(msg, type = 'info') {
                                const entry = document.createElement('div');
                                entry.className = 'log-entry log-' + type;
                                entry.textContent = '> ' + (typeof msg === 'object' ? JSON.stringify(msg) : msg);
                                output.appendChild(entry);
                                output.scrollTop = output.scrollHeight;
                            }
                            window.console.log = (m) => log(m, 'info');
                            window.console.error = (m) => log(m, 'error');
                            window.onerror = (msg, url, line) => {
                                log('Error: ' + msg + ' (Line: ' + line + ')', 'error');
                                status.textContent = 'Failed';
                                status.style.background = '#7f1d1d';
                                return true;
                            };
                            try {
                                output.innerHTML = '';
                                ${code}
                                status.textContent = 'Executed Successfully';
                                status.style.background = '#064e3b';
                            } catch (e) {
                                log(e.message, 'error');
                                status.textContent = 'Execution Error';
                                status.style.background = '#7f1d1d';
                            }
                        })();
                    <\/script>
                `;
                doc.write(jsWrapper);
            }
            doc.close();

            // Validation logic
            const normalizedCode = code.replace(/\s+/g, ' ').trim().toLowerCase();
            const solution = lesson.solution || lesson.goal || "";
            let isCorrect = false;

            if (Array.isArray(solution)) {
                isCorrect = solution.every(term => normalizedCode.includes(term.toLowerCase()));
            } else if (solution) {
                isCorrect = normalizedCode.includes(solution.toLowerCase());
            }

            if (isCorrect) {
                if (nextBtn.classList.contains('hidden')) {
                    nextBtn.classList.remove('hidden');
                    nextBtn.classList.add('animate-fade');
                }

                // Show success alert only on manual click and if not already alerted for this level
                if (isManual && this.lastSolvedLevel !== this.selectedLesson) {
                    const successText = this.currentLang === 'hi' ? 'शाबाश! आपका कोड सही है।' : 'Great Job! Your code is correct.';
                    alert(successText);
                    this.lastSolvedLevel = this.selectedLesson;
                }
            } else if (!solution) {
                nextBtn.classList.remove('hidden');
            } else {
                nextBtn.classList.add('hidden');
                // Show failure alert only on manual click 
                if (isManual) {
                    const failText = this.currentLang === 'hi' ? 'आपका कोड गलत है। कृपया फिर से कोशिश करें!' : 'Your code is incorrect. Please try again!';
                    alert(failText);
                }
            }
        };

        runBtn.onclick = () => executeCode(true);

        // Also update on input for HTML/CSS for better UX, but explicit RUN for JS
        editor.oninput = () => {
            if (this.selectedCourse !== 'js') {
                executeCode(false);
            }
        };

        executeCode(); // Initial run

        nextBtn.onclick = () => {
            const categorizedCourses = ['all-tags', 'all-css', 'all-js'];
            if (!isLastLesson) {
                if (categorizedCourses.includes(this.selectedCourse) && typeof this.selectedLesson === 'object') {
                    this.selectedLesson.tagIndex++;
                } else {
                    this.selectedLesson++;
                }
                this.render();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                if (categorizedCourses.includes(this.selectedCourse) && typeof this.selectedLesson === 'object') {
                    this.navigate('course', this.selectedCourse, this.selectedLesson.catId);
                } else {
                    this.navigate('dashboard');
                }
            }
        };
    }
}

window.app = new AcademyApp();

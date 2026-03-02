const cvContent = document.getElementById('cv-content');

// Datos incrustados para funcionamiento inmediato (sin problemas de servidor local)
const cvData = {
    "personal_info": {
        "name": "Alejandro Sanmiguel Herrera",
        "photo": "perfil.jpg",
        "title": "ESTUDIANTE DE INGENIERIA DE SISTEMAS",
        "profile": "Estudiante de Ingeniería de Sistemas de 8vo semestre en la Universidad Santiago de Cali, enfocado en el desarrollo de soluciones tecnológicas innovadoras. Me caracterizo por mi capacidad de resolución de problemas, liderazgo positivo y una fuerte orientación al trabajo en equipo. Busco mi primera oportunidad profesional para aportar mi entusiasmo, adaptabilidad y sólidos conocimientos técnicos en un entorno dinámico y de crecimiento constante.",
        "email": "alejosnami2907@gmail.com",
        "phone": "+57 321 275 9617",
        "location": "Cali, Colombia",
        "links": [
            { "label": "GitHub", "url": "#" },
            { "label": "LinkedIn", "url": "#" }
        ]
    },
    "experience": [],
    "education": [
        {
            "institution": "Universidad Santiago de Cali",
            "degree": "Ingeniería de Sistemas (8vo Semestre)",
            "period": "En curso"
        },
        {
            "institution": "SENA",
            "degree": "Técnico en Informática y Diseño Web",
            "period": "Finalizado"
        }
    ],
    "skills": [
        { "name": "Trabajo en Equipo", "level": 95 },
        { "name": "Liderazgo Positivo", "level": 90 },
        { "name": "Resolución de Problemas", "level": 98 },
        { "name": "Comunicación Asertiva", "level": 92 },
        { "name": "Adaptabilidad al Cambio", "level": 95 }
    ],
    "languages": [
        { "name": "Español", "level": "Nativo" },
        { "name": "Inglés", "level": "B2 - Intermedio Alto" }
    ]
};

function renderCV() {
    const { personal_info, experience, education, skills, languages } = cvData;

    cvContent.innerHTML = `
        <div class="bg-watermark fade-in">${personal_info.name}</div>
        <div class="cv-hero fade-in">
            <a href="foto-perfil.html" class="hero-photo-link">
                <div class="hero-photo">
                    <img src="${personal_info.photo}" alt="${personal_info.name}" onerror="this.src='https://ui-avatars.com/api/?name=${personal_info.name}&background=random&size=200';">
                </div>
            </a>
            <div class="hero-text">
                <h1>${personal_info.name}</h1>
                <p class="hero-subtitle">${personal_info.title}</p>
            </div>
            <div class="hero-contact">
                <div class="contact-pill"><span>📧</span> ${personal_info.email}</div>
                <div class="contact-pill"><span>📱</span> ${personal_info.phone}</div>
                <div class="contact-pill"><span>📍</span> ${personal_info.location}</div>
            </div>
        </div>

        <div class="cv-layout">
            <aside class="cv-left slide-up">
                <section class="glass-panel">
                    <h2 class="panel-title">Competencias Personales</h2>
                    <div class="skills-stack">
                        ${skills.map(skill => `
                            <div class="skill-row">
                                <div class="skill-label">
                                    <span>${skill.name}</span>
                                    <span>${skill.level}%</span>
                                </div>
                                <div class="skill-track">
                                    <div class="skill-fill" style="width: 0%" data-level="${skill.level}"></div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>

                <section class="glass-panel">
                    <h2 class="panel-title">Idiomas</h2>
                    <div class="lang-grid">
                        ${languages.map(lang => `
                            <div class="lang-card">
                                <b>${lang.name}</b>
                                <span>${lang.level}</span>
                            </div>
                        `).join('')}
                    </div>
                </section>
            </aside>

            <main class="cv-right slide-up" style="animation-delay: 0.2s">
                <section class="glass-panel">
                    <h2 class="panel-title">Perfil</h2>
                    <p class="cv-profile-text">${personal_info.profile}</p>
                </section>

                <section class="glass-panel">
                    <h2 class="panel-title">Experiencia</h2>
                    <div class="experience-timeline">
                        ${experience.length > 0 ? experience.map(exp => `
                            <div class="exp-item">
                                <div class="exp-header">
                                    <span class="exp-period">${exp.period}</span>
                                    <h3>${exp.role}</h3>
                                    <p class="exp-company">${exp.company}</p>
                                </div>
                                <p class="exp-desc">${exp.description}</p>
                            </div>
                        `).join('') : '<p class="cv-profile-text" style="opacity: 0.5;">En búsqueda de mi primera oportunidad profesional para aplicar mis conocimientos en ingeniería de sistemas.</p>'}
                    </div>
                </section>

                <section class="glass-panel">
                    <h2 class="panel-title">Educación</h2>
                    <div class="education-grid">
                        ${education.map(edu => `
                            <div class="edu-card">
                                <span class="edu-period">${edu.period}</span>
                                <h4>${edu.degree}</h4>
                                <p>${edu.institution}</p>
                            </div>
                        `).join('')}
                    </div>
                </section>
            </main>
        </div>
    `;

    // Activar animaciones de barras de habilidades
    setTimeout(() => {
        document.querySelectorAll('.skill-fill').forEach(fill => {
            fill.style.width = fill.dataset.level + '%';
        });
    }, 500);
}

renderCV();

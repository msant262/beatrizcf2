// Ultra Modern vCard JavaScript
class UltraModernVCard {
    constructor() {
        this.currentLanguage = 'pt-BR';
        this.translations = {};
        this.init();
    }

    async init() {
        await this.loadTranslations();
        this.setupLanguageSelector();
        this.setupTabSystem();
        this.setupAnimations();
        this.setupInteractions();
        this.detectLanguage();
        this.translate();
        this.populateContent();
    }

    async loadTranslations() {
        // Portuguese (Brazil)
        this.translations['pt-BR'] = {
            profile: {
                name: 'Beatriz Ferrari',
                title: 'Engenheira Elétrica',
                position: 'Mercedes-Benz do Brasil',
                downloadCV: 'Download CV'
            },
            contact: {
                email: 'beatrizcferrari1@gmail.com',
                phone: '+55 (11) 986 613 146',
                location: 'Santo André, SP',
                birthday: '23 de Março, 1992'
            },
            tabs: {
                about: 'Sobre',
                experience: 'Currículo',
                skills: 'Habilidades',
                education: 'Educação'
            },
            about: {
                title: 'Sobre a Beatriz',
                description1: 'Sou Engenheira Elétrica, formada pela UFABC de Santo André, atualmente trabalho como Engenheira de Qualidade em Confiabilidade do Produto na Mercedes-Benz do Brasil.',
                highlights: [
                    'Engenheira de Qualidade em Confiabilidade de Produtos para Caminhões, responsável por freios e sistemas eletrônicos.',
                    'Monitoramento e coordenação de ações através do método 8D para encontrar causa raiz e definir soluções.',
                    'Participação em videoconferências semanais com a Alemanha para discussões técnicas.',
                    'Coordenação de fórum relacionado à Corrosão com grupo multidisciplinar.',
                    'Representante de qualidade em futuros projetos (método CVDS).',
                    'Experiência de intercâmbio no Programa Ciências sem Fronteiras na Holanda.',
                    'Fluente em inglês (95%), espanhol avançado (80%) e alemão intermediário (50%).'
                ]
            },
            experience: {
                title: 'Experiência Profissional',
                jobs: [
                    {
                        title: 'Engenheiro de Qualidade em Confiabilidade do Produto',
                        company: 'Mercedes-Benz do Brasil',
                        period: '04/2018 — Atual',
                        description: 'Engenheiro de Qualidade em Confiabilidade de Produtos para Caminhões, Ônibus e Vans, responsável por freios e sistemas eletrônicos.',
                        achievements: [
                            'Monitoramento e coordenação de ações através do método 8D',
                            'Análise de dados de garantia e priorização de problemas',
                            'Videoconferências semanais com parceiros alemães',
                            'Coordenação de fórum de Corrosão com grupo multidisciplinar',
                            'Representante de qualidade em projetos futuros (método CVDS)'
                        ]
                    },
                    {
                        title: 'Estagiário em Confiabilidade do Produto',
                        company: 'Mercedes-Benz do Brasil',
                        period: '10/2016 — 03/2018',
                        description: 'Estagiário em Confiabilidade, focado em resolver falhas críticas do produto para satisfação do cliente.',
                        achievements: [
                            'Responsável por fóruns de melhoria de veículos',
                            'Interface direta com sede alemã',
                            'Implementação de novo sistema de recuperação de fornecedores',
                            'Selecionado como um dos melhores estagiários de 2017'
                        ]
                    },
                    {
                        title: 'Estagiário em Engenharia de Manutenção',
                        company: 'Rhodia Acetow (Grupo Solvay)',
                        period: '01/2013 — 06/2014',
                        description: 'Monitoramento e melhoria do processo produtivo.',
                        achievements: [
                            'Atualização de diagrama em fase única da usina',
                            'Instalação de sensores e concepção de trocadores de calor',
                            'Projetos de iluminação de emergência',
                            'Atualização de procedimentos de segurança'
                        ]
                    }
                ]
            },
            skills: {
                title: 'Habilidades e Competências',
                categories: {
                    technical: 'Habilidades Tecnológicas',
                    interpersonal: 'Habilidades Interpessoais',
                    languages: 'Idiomas'
                },
                technical: [
                    { name: 'Pacote Office', level: 95 },
                    { name: 'Power BI', level: 80 },
                    { name: 'AutoCAD', level: 70 },
                    { name: 'Programação', level: 50 }
                ],
                interpersonal: [
                    { name: 'Empatia', level: 98 },
                    { name: 'Liderança', level: 90 },
                    { name: 'Comunicação', level: 95 },
                    { name: 'Trabalho em Equipe', level: 92 }
                ],
                languages: [
                    { name: 'Português', level: 'Nativo' },
                    { name: 'Inglês', level: '95%' },
                    { name: 'Espanhol', level: '80%' },
                    { name: 'Alemão', level: '50%' },
                    { name: 'Francês', level: '20%' }
                ]
            },
            education: {
                title: 'Formação Acadêmica',
                degrees: [
                    {
                        title: 'Bacharel em Engenharia de Energia',
                        institution: 'Universidade Federal do ABC (UFABC)',
                        period: 'Finalizado - 2017',
                        description: 'Geometria Analítica, Análise Instrumental, Máquinas e Equipamentos Elétricos, Energia Solar Fotovoltaica'
                    },
                    {
                        title: 'Engenharia Elétrica e Eletrônica',
                        institution: 'Universidade de Saxion (Holanda) - Ciências sem Fronteiras',
                        period: '2014 - 2015',
                        description: 'Circuitos elétricos, Projeto de instalações elétricas, Ondas e propagação, Microprocessadores'
                    },
                    {
                        title: 'Bacharel em Ciência e Tecnologia',
                        institution: 'Universidade Federal do ABC (UFABC)',
                        period: 'Finalizado - 2014',
                        description: 'Sistema de Gestão e Segurança no Trabalho, Administração e Empreendedorismo, Ciência, Tecnologia e Sociedade'
                    },
                    {
                        title: 'Técnico Eletrônico',
                        institution: 'ETEC Júlio de Mesquita',
                        period: 'Finalizado - 2009',
                        description: 'Telecomunicações, Sistemas Digitais, Inglês Instrumental, Segurança em Instalações Elétricas'
                    }
                ]
            }
        };

        // English (US)
        this.translations['en-US'] = {
            profile: {
                name: 'Beatriz Ferrari',
                title: 'Electrical Engineer',
                position: 'Quality Engineer',
                downloadCV: 'Download CV'
            },
            contact: {
                email: 'beatrizcferrari1@gmail.com',
                phone: '+55 (11) 986 613 146',
                location: 'Santo André, SP',
                birthday: 'March 23rd, 1992'
            },
            tabs: {
                about: 'About',
                experience: 'Resume',
                skills: 'Skills',
                education: 'Education'
            },
            about: {
                title: 'About Beatriz',
                description1: 'I am an Electrical Engineer, graduated from UFABC in Santo André, currently working as a Quality Engineer at one of the largest truck manufacturers in Brazil.',
                highlights: [
                    'Professional with 4 years of experience in the automotive industry, with solid experience in quality management, familiarity with production processes and project management.',
                    'Recognized throughout my career for professionalism, quick learning and results achieved.',
                    'Expert in Excel and PowerPoint.',
                    'International exchange experience at a Dutch university.',
                    'Fluent in English, advanced Spanish speaker and intermediate German conversation skills.'
                ]
            },
            experience: {
                title: 'Professional Experience',
                jobs: [
                    {
                        title: 'Quality Engineer',
                        company: 'Truck Manufacturer',
                        period: '2020 - Current',
                        description: 'Quality management in production processes, project coordination and root cause investigation in corrosion problems.',
                        achievements: [
                            'Leadership in quality improvement projects',
                            '30% reduction in non-conformities',
                            'Implementation of new control processes'
                        ]
                    },
                    {
                        title: 'Junior Engineer',
                        company: 'Automotive Industry',
                        period: '2018 - 2020',
                        description: 'Technical support in production processes and quality analysis.',
                        achievements: [
                            'Development of quality procedures',
                            'Production data analysis',
                            'Support to multidisciplinary teams'
                        ]
                    }
                ]
            },
            skills: {
                title: 'Technical Skills',
                categories: {
                    technical: 'Technical',
                    software: 'Software',
                    languages: 'Languages'
                },
                technical: [
                    { name: 'Quality Management', level: 95 },
                    { name: 'Production Processes', level: 90 },
                    { name: 'Project Management', level: 85 },
                    { name: 'Data Analysis', level: 88 }
                ],
                software: [
                    { name: 'Advanced Excel', level: 95 },
                    { name: 'PowerPoint', level: 90 },
                    { name: 'AutoCAD', level: 75 },
                    { name: 'MATLAB', level: 70 }
                ],
                languages: [
                    { name: 'Portuguese', level: 'Native' },
                    { name: 'English', level: 'Fluent' },
                    { name: 'Spanish', level: 'Advanced' },
                    { name: 'German', level: 'Intermediate' }
                ]
            },
            education: {
                title: 'Education',
                degrees: [
                    {
                        title: 'Bachelor in Energy Engineering',
                        institution: 'Federal University of ABC (UFABC)',
                        period: 'Completed - 2017',
                        description: 'Analytical Geometry, Instrumental Analysis, Electrical Machines and Equipment, Photovoltaic Solar Energy'
                    },
                    {
                        title: 'Electrical and Electronic Engineering',
                        institution: 'Saxion University of Applied Sciences (Netherlands) - Science without Borders Program',
                        period: '2014 - 2015',
                        description: 'Electrical circuits, Electrical installation design, Waves and propagation, Microprocessors'
                    },
                    {
                        title: 'Bachelor in Science and Technology',
                        institution: 'Federal University of ABC (UFABC)',
                        period: 'Completed - 2014',
                        description: 'Management and Safety Systems at Work, Administration and Entrepreneurship, Science, Technology and Society'
                    },
                    {
                        title: 'Electronic Technician',
                        institution: 'ETEC Júlio de Mesquita',
                        period: 'Completed - 2009',
                        description: 'Telecommunications, Digital Systems, Instrumental English, Safety in Electrical Installations and Services'
                    }
                ]
            }
        };
    }

    detectLanguage() {
        const urlParams = new URLSearchParams(window.location.search);
        const langParam = urlParams.get('lang');
        
        if (langParam && this.translations[langParam]) {
            this.currentLanguage = langParam;
        } else {
            const savedLang = localStorage.getItem('preferred-language');
            if (savedLang && this.translations[savedLang]) {
                this.currentLanguage = savedLang;
            } else {
                const browserLang = navigator.language || navigator.userLanguage;
                if (browserLang.startsWith('en')) {
                    this.currentLanguage = 'en-US';
                } else {
                    this.currentLanguage = 'pt-BR';
                }
            }
        }
        
        document.documentElement.lang = this.currentLanguage;
        this.updateLanguageSelector();
    }

    setupLanguageSelector() {
        const langButtons = document.querySelectorAll('[data-lang]');
        langButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = btn.getAttribute('data-lang');
                this.changeLanguage(lang);
            });
        });
    }

    updateLanguageSelector() {
        const langButtons = document.querySelectorAll('[data-lang]');
        langButtons.forEach(btn => {
            const lang = btn.getAttribute('data-lang');
            if (lang === this.currentLanguage) {
                btn.classList.remove('opacity-70');
                btn.classList.add('ring-2', 'ring-white/50');
            } else {
                btn.classList.add('opacity-70');
                btn.classList.remove('ring-2', 'ring-white/50');
            }
        });
    }

    changeLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLanguage = lang;
            localStorage.setItem('preferred-language', lang);
            document.documentElement.lang = lang;
            this.translate();
            this.populateContent();
            this.updateLanguageSelector();
        }
    }

    translate() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getTranslation(key);
            if (translation) {
                element.textContent = translation;
            }
        });
    }

    getTranslation(key) {
        const keys = key.split('.');
        let translation = this.translations[this.currentLanguage];
        
        for (const k of keys) {
            if (translation && translation[k]) {
                translation = translation[k];
            } else {
                return null;
            }
        }
        
        return translation;
    }

    setupTabSystem() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabPanels = document.querySelectorAll('.tab-panel');

        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabId = btn.dataset.tab;
                
                // Remove active classes
                tabButtons.forEach(b => {
                    b.classList.remove('active');
                    b.classList.remove('glass-blue', 'text-engineering-yellow', 'shadow-lg');
                    b.classList.add('text-white/70', 'hover:text-engineering-yellow', 'hover-neon');
                });
                
                tabPanels.forEach(p => {
                    p.classList.remove('active');
                    p.classList.add('hidden');
                });
                
                // Add active classes
                btn.classList.add('active');
                btn.classList.add('glass-blue', 'text-engineering-yellow', 'shadow-lg');
                btn.classList.remove('text-white/70', 'hover:text-engineering-yellow', 'hover-neon');
                
                const targetPanel = document.getElementById(tabId);
                if (targetPanel) {
                    targetPanel.classList.remove('hidden');
                    targetPanel.classList.add('active');
                    
                    // Add entrance animation
                    targetPanel.style.animation = 'fadeIn 0.5s ease-out';
                }
            });
        });

        // Set initial active state
        const activeBtn = document.querySelector('.tab-btn.active');
        if (activeBtn) {
            activeBtn.classList.add('glass-blue', 'text-engineering-yellow', 'shadow-lg');
            activeBtn.classList.remove('text-white/70');
        }
    }

    populateContent() {
        const t = this.translations[this.currentLanguage];
        
        // Populate experience section
        this.populateExperience(t.experience);
        
        // Populate skills section
        this.populateSkills(t.skills);
        
        // Populate education section
        this.populateEducation(t.education);
    }

    populateExperience(experience) {
        const container = document.querySelector('#experience .space-y-6');
        if (!container || !experience.jobs) return;

        container.innerHTML = experience.jobs.map(job => `
            <div class="glass rounded-2xl p-6 hover-lift">
                <div class="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                        <h3 class="text-xl font-semibold text-white mb-1">${job.title}</h3>
                        <p class="text-accent-400 font-medium mb-2">${job.company}</p>
                    </div>
                    <span class="text-sm text-engineering-blue-electric glass-blue px-3 py-1 rounded-full">${job.period}</span>
                </div>
                <p class="text-white/80 mb-4">${job.description}</p>
                <div class="space-y-2">
                    ${job.achievements.map(achievement => `
                        <div class="flex items-start gap-2">
                            <div class="w-1.5 h-1.5 bg-primary-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span class="text-sm text-white/70">${achievement}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    populateSkills(skills) {
        const container = document.querySelector('#skills .space-y-8');
        if (!container) return;

        container.innerHTML = `
            <div class="grid md:grid-cols-2 gap-6 mb-8">
                <div class="glass rounded-2xl p-6">
                    <h3 class="text-xl font-semibold text-white mb-6">${skills.categories.technical}</h3>
                    <div class="space-y-4">
                        ${skills.technical.map(skill => `
                            <div class="skill-item">
                                <div class="flex justify-between items-center mb-2">
                                    <span class="text-white/90 font-medium">${skill.name}</span>
                                    <span class="text-sm text-accent-400 font-semibold">${skill.level}%</span>
                                </div>
                                <div class="w-full bg-engineering-black-light rounded-full h-2 skill-bar">
                                    <div class="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-1000 ease-out" style="width: ${skill.level}%"></div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="glass rounded-2xl p-6">
                    <h3 class="text-xl font-semibold text-white mb-6">${skills.categories.interpersonal}</h3>
                    <div class="space-y-4">
                        ${skills.interpersonal.map(skill => `
                            <div class="skill-item">
                                <div class="flex justify-between items-center mb-2">
                                    <span class="text-white/90 font-medium">${skill.name}</span>
                                    <span class="text-sm text-accent-400 font-semibold">${skill.level}%</span>
                                </div>
                                <div class="w-full bg-engineering-black-light rounded-full h-2 skill-bar">
                                    <div class="bg-gradient-to-r from-secondary-500 to-accent-500 h-2 rounded-full transition-all duration-1000 ease-out" style="width: ${skill.level}%"></div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <div class="glass rounded-2xl p-6">
                <h3 class="text-xl font-semibold text-white mb-6">${skills.categories.languages}</h3>
                <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                    ${skills.languages.map(lang => `
                        <div class="flex justify-between items-center p-3 glass-ultra rounded-xl">
                            <span class="text-white/90 font-medium">${lang.name}</span>
                            <span class="text-sm text-accent-400 font-semibold">${lang.level}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    populateEducation(education) {
        const container = document.querySelector('#education .space-y-6');
        if (!container || !education.degrees) return;

        container.innerHTML = education.degrees.map(degree => `
            <div class="glass-ultra rounded-2xl p-6 hover-neon">
                <div class="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                        <h3 class="text-xl font-semibold text-engineering-yellow mb-1">${degree.title}</h3>
                        <p class="text-engineering-purple font-medium mb-2">${degree.institution}</p>
                    </div>
                    <span class="text-sm text-engineering-blue-electric glass-blue px-3 py-1 rounded-full">${degree.period}</span>
                </div>
                <p class="text-gray-300">${degree.description}</p>
            </div>
        `).join('');
    }

    setupAnimations() {
        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeIn 0.6s ease-out';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements
        document.querySelectorAll('.hover-lift, .glass').forEach(el => {
            observer.observe(el);
        });

        // Animate skill bars when visible
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBars = entry.target.querySelectorAll('.skill-item .bg-gradient-to-r');
                    progressBars.forEach(bar => {
                        const width = bar.style.width;
                        bar.style.width = '0%';
                        setTimeout(() => {
                            bar.style.width = width;
                        }, 300);
                    });
                    skillObserver.unobserve(entry.target);
                }
            });
        });

        document.querySelectorAll('#skills').forEach(el => {
            skillObserver.observe(el);
        });
    }

    setupInteractions() {
        // Parallax effect for background elements
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.animate-float');
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.1);
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });

        // Add ripple effect to buttons
        document.addEventListener('click', (e) => {
            if (e.target.matches('button') || e.target.closest('button')) {
                const button = e.target.matches('button') ? e.target : e.target.closest('button');
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s ease-out;
                    pointer-events: none;
                `;
                
                button.style.position = 'relative';
                button.style.overflow = 'hidden';
                button.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            }
        });

        // Add ripple animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Download functions
function downloadCV() {
    const link = document.createElement('a');
    link.href = 'assets/files/Beatriz_Ferrari_Curriculo.pdf';
    link.download = 'Beatriz_Ferrari_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function downloadVCard() {
    const link = document.createElement('a');
    link.href = 'assets/files/beatriz-ferrari.vcf';
    link.download = 'Beatriz_Ferrari.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new UltraModernVCard();
});
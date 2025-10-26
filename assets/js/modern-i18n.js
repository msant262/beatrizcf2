// Modern Internationalization System for vCard
class ModernI18n {
    constructor() {
        this.currentLanguage = 'pt-BR';
        this.translations = {};
        this.init();
    }

    async init() {
        await this.loadTranslations();
        this.setupLanguageSelector();
        this.detectLanguage();
        this.translate();
    }

    async loadTranslations() {
        // Portuguese (Brazil)
        this.translations['pt-BR'] = {
            profile: {
                name: 'Beatriz Ferrari',
                title: 'Engenheira',
                downloadCV: 'Download CV'
            },
            contact: {
                email: 'beatriz.ferrari@email.com',
                phone: '+55 (11) 986 613 146',
                location: 'Santo André, SP',
                birthday: '23 de Março, 1992'
            },
            tabs: {
                about: 'Sobre',
                experience: 'Experiência',
                skills: 'Habilidades',
                education: 'Educação',
                extracurricular: 'Extracurricular'
            },
            about: {
                title: 'Sobre a Beatriz',
                description1: 'Engenheira Elétrica formada pela UFABC, atualmente atuando como Engenheira de Qualidade na Mercedes-Benz do Brasil, uma das maiores montadoras do país no segmento de caminhões.',
                profile: {
                    title: 'Perfil Profissional'
                },
                highlights: {
                    title: 'Destaques Profissionais',
                    industry: {
                        title: 'Experiência Industrial',
                        description: '4+ anos na indústria automobilística com expertise em gestão de qualidade, processos produtivos e gestão de projetos.'
                    },
                    recognition: {
                        title: 'Reconhecimento Profissional',
                        description: 'Reconhecida pelo profissionalismo, rápido aprendizado e resultados consistentes ao longo da carreira.'
                    },
                    technical: {
                        title: 'Expertise Técnica',
                        description: 'Especialista em Excel, PowerPoint, Power BI e ferramentas de análise de dados para otimização de processos.'
                    },
                    international: {
                        title: 'Experiência Internacional',
                        description: 'Intercâmbio acadêmico na Universidade Saxion, Holanda, ampliando perspectivas globais em engenharia.'
                    }
                },
                competencies: {
                    title: 'Competências Principais',
                    quality: 'Gestão de Qualidade',
                    projects: 'Gestão de Projetos',
                    leadership: 'Liderança',
                    global: 'Visão Global'
                },
                languages: {
                    title: 'Competências Linguísticas',
                    portuguese: 'Português',
                    english: 'Inglês',
                    spanish: 'Espanhol',
                    german: 'Alemão',
                    native: 'Nativo',
                    fluent: 'Fluente',
                    advanced: 'Avançado',
                    intermediate: 'Intermediário'
                },
                stats: {
                    experience: 'Anos de Experiência',
                    projects: 'Projetos Concluídos'
                }
            },
            experience: {
                title: 'Experiência Profissional',
                current: 'Atual',
                jobs: [
                    {
                        title: 'Engenheira Sênior',
                        company: 'TechCorp Solutions',
                        period: '2022 - Atual',
                        description: 'Liderança de projetos de infraestrutura tecnológica, desenvolvimento de soluções inovadoras e mentoria de equipes técnicas em automação industrial.'
                    },
                    {
                        title: 'Engenheira Pleno',
                        company: 'InnovateEng Ltd.',
                        period: '2020 - 2022',
                        description: 'Desenvolvimento de sistemas automatizados, otimização de processos industriais e implementação de soluções IoT para indústria 4.0.'
                    },
                    {
                        title: 'Engenheira Júnior',
                        company: 'StartupTech Inc.',
                        period: '2018 - 2020',
                        description: 'Análise de requisitos técnicos, desenvolvimento de protótipos e suporte a projetos de pesquisa e desenvolvimento.'
                    }
                ]
            },
            skills: {
                title: 'Habilidades Técnicas',
                categories: {
                    technologies: 'Tecnologias',
                    specialties: 'Especialidades',
                    languages: 'Idiomas'
                },
                specialties: [
                    { name: 'Automação Industrial', level: 95 },
                    { name: 'Sistemas de Energia', level: 90 },
                    { name: 'Gestão de Projetos', level: 85 }
                ],
                languages: [
                    { name: 'Português', level: 'Nativo' },
                    { name: 'Inglês', level: 'Avançado' },
                    { name: 'Espanhol', level: 'Intermediário' }
                ]
            },
            education: {
                title: 'Formação Acadêmica',
                degrees: [
                    {
                        title: 'Mestrado em Engenharia Elétrica',
                        institution: 'Universidade de São Paulo (USP)',
                        period: '2020 - 2022',
                        description: 'Especialização em Sistemas de Energia e Automação Industrial. Dissertação sobre otimização de redes elétricas inteligentes.'
                    },
                    {
                        title: 'Bacharelado em Engenharia Elétrica',
                        institution: 'Universidade Estadual de Campinas (UNICAMP)',
                        period: '2014 - 2018',
                        description: 'Formação sólida em fundamentos de engenharia elétrica, com ênfase em eletrônica de potência e sistemas de controle.'
                    }
                ],
                certifications: 'Certificações',
                certs: [
                    'Project Management Professional (PMP)',
                    'AWS Cloud Practitioner',
                    'Lean Six Sigma Green Belt'
                ]
            },
            extracurricular: {
                title: 'Atividades Extracurriculares',
                volunteer: {
                    title: 'Trabalho Voluntário',
                    item1: {
                        title: 'Mentoria em Engenharia para Mulheres',
                        description: 'Mentoria para estudantes de engenharia, focando no desenvolvimento de habilidades técnicas e liderança feminina na área tecnológica.'
                    },
                    item2: {
                        title: 'Projeto Energia Sustentável - Comunidades',
                        description: 'Desenvolvimento de soluções de energia renovável para comunidades carentes, incluindo instalação de painéis solares e sistemas de eficiência energética.'
                    }
                },
                courses: {
                    title: 'Cursos e Certificações',
                    item1: 'Lean Six Sigma Green Belt',
                    item2: 'Gestão de Projetos (PMP)',
                    item3: 'Indústria 4.0 e IoT',
                    item4: 'Sistemas de Energia Renovável'
                },
                awards: {
                    title: 'Prêmios e Reconhecimentos',
                    item1: {
                        title: 'Excelência em Qualidade Industrial',
                        description: 'Reconhecimento por implementação de melhorias que resultaram em 15% de redução de defeitos na linha de produção.'
                    },
                    item2: {
                        title: 'Inovação em Sustentabilidade',
                        description: 'Projeto de TCC sobre otimização energética em sistemas industriais, classificado entre os 3 melhores da turma.'
                    }
                },
                languages: {
                    title: 'Idiomas',
                    english: 'Inglês',
                    spanish: 'Espanhol',
                    german: 'Alemão',
                    french: 'Francês'
                }
            },
            skills: {
                title: 'Habilidades Técnicas',
                technical: {
                    title: 'Competências Tecnológicas'
                },
                soft: {
                    title: 'Competências Interpessoais'
                },
                engineering: {
                    title: 'Especialidades de Engenharia'
                }
            }
        };

        // English (US)
        this.translations['en-US'] = {
            profile: {
                name: 'Beatriz Ferrari',
                title: 'Engineer',
                downloadCV: 'Download CV'
            },
            contact: {
                email: 'beatriz.ferrari@email.com',
                phone: '+55 (11) 986 613 146',
                location: 'Santo André, SP',
                birthday: 'March 23rd, 1992'
            },
            tabs: {
                about: 'About',
                experience: 'Experience',
                skills: 'Skills',
                education: 'Education',
                extracurricular: 'Extracurricular'
            },
            about: {
                title: 'About Beatriz',
                description1: 'Electrical Engineer graduated from UFABC, currently working as Quality Engineer at Mercedes-Benz do Brasil, one of the largest truck manufacturers in the country.',
                profile: {
                    title: 'Professional Profile'
                },
                highlights: {
                    title: 'Professional Highlights',
                    industry: {
                        title: 'Industrial Experience',
                        description: '4+ years in the automotive industry with expertise in quality management, production processes and project management.'
                    },
                    recognition: {
                        title: 'Professional Recognition',
                        description: 'Recognized for professionalism, quick learning and consistent results throughout career.'
                    },
                    technical: {
                        title: 'Technical Expertise',
                        description: 'Expert in Excel, PowerPoint, Power BI and data analysis tools for process optimization.'
                    },
                    international: {
                        title: 'International Experience',
                        description: 'Academic exchange at Saxion University, Netherlands, expanding global perspectives in engineering.'
                    }
                },
                competencies: {
                    title: 'Core Competencies',
                    quality: 'Quality Management',
                    projects: 'Project Management',
                    leadership: 'Leadership',
                    global: 'Global Vision'
                },
                languages: {
                    title: 'Language Skills',
                    portuguese: 'Portuguese',
                    english: 'English',
                    spanish: 'Spanish',
                    german: 'German',
                    native: 'Native',
                    fluent: 'Fluent',
                    advanced: 'Advanced',
                    intermediate: 'Intermediate'
                },
                stats: {
                    experience: 'Years of Experience',
                    projects: 'Completed Projects'
                }
            },
            experience: {
                title: 'Professional Experience',
                current: 'Current',
                jobs: [
                    {
                        title: 'Senior Engineer',
                        company: 'TechCorp Solutions',
                        period: '2022 - Current',
                        description: 'Leadership of technological infrastructure projects, development of innovative solutions and mentoring of technical teams in industrial automation.'
                    },
                    {
                        title: 'Mid-level Engineer',
                        company: 'InnovateEng Ltd.',
                        period: '2020 - 2022',
                        description: 'Development of automated systems, industrial process optimization and implementation of IoT solutions for industry 4.0.'
                    },
                    {
                        title: 'Junior Engineer',
                        company: 'StartupTech Inc.',
                        period: '2018 - 2020',
                        description: 'Technical requirements analysis, prototype development and support for research and development projects.'
                    }
                ]
            },
            skills: {
                title: 'Technical Skills',
                categories: {
                    technologies: 'Technologies',
                    specialties: 'Specialties',
                    languages: 'Languages'
                },
                specialties: [
                    { name: 'Industrial Automation', level: 95 },
                    { name: 'Energy Systems', level: 90 },
                    { name: 'Project Management', level: 85 }
                ],
                languages: [
                    { name: 'Portuguese', level: 'Native' },
                    { name: 'English', level: 'Advanced' },
                    { name: 'Spanish', level: 'Intermediate' }
                ]
            },
            education: {
                title: 'Education',
                degrees: [
                    {
                        title: 'Master in Electrical Engineering',
                        institution: 'University of São Paulo (USP)',
                        period: '2020 - 2022',
                        description: 'Specialization in Energy Systems and Industrial Automation. Dissertation on smart grid optimization.'
                    },
                    {
                        title: 'Bachelor in Electrical Engineering',
                        institution: 'State University of Campinas (UNICAMP)',
                        period: '2014 - 2018',
                        description: 'Solid foundation in electrical engineering fundamentals, with emphasis on power electronics and control systems.'
                    }
                ],
                certifications: 'Certifications',
                certs: [
                    'Project Management Professional (PMP)',
                    'AWS Cloud Practitioner',
                    'Lean Six Sigma Green Belt'
                ]
            },
            extracurricular: {
                title: 'Extracurricular Activities',
                volunteer: {
                    title: 'Volunteer Work',
                    item1: {
                        title: 'Engineering Mentorship for Women',
                        description: 'Mentoring engineering students, focusing on technical skills development and female leadership in technology.'
                    },
                    item2: {
                        title: 'Sustainable Energy Project - Communities',
                        description: 'Development of renewable energy solutions for underserved communities, including solar panel installation and energy efficiency systems.'
                    }
                },
                courses: {
                    title: 'Courses & Certifications',
                    item1: 'Lean Six Sigma Green Belt',
                    item2: 'Project Management (PMP)',
                    item3: 'Industry 4.0 and IoT',
                    item4: 'Renewable Energy Systems'
                },
                awards: {
                    title: 'Awards & Recognition',
                    item1: {
                        title: 'Excellence in Industrial Quality',
                        description: 'Recognition for implementing improvements that resulted in 15% reduction of defects in the production line.'
                    },
                    item2: {
                        title: 'Innovation in Sustainability',
                        description: 'Thesis project on energy optimization in industrial systems, ranked among the top 3 in the class.'
                    }
                },
                languages: {
                    title: 'Languages',
                    english: 'English',
                    spanish: 'Spanish',
                    german: 'German',
                    french: 'French'
                }
            },
            skills: {
                title: 'Technical Skills',
                technical: {
                    title: 'Technological Competencies'
                },
                soft: {
                    title: 'Interpersonal Skills'
                },
                engineering: {
                    title: 'Engineering Specialties'
                }
            }
        };
    }

    detectLanguage() {
        // Check URL parameter
        const urlParams = new URLSearchParams(window.location.search);
        const langParam = urlParams.get('lang');
        
        if (langParam && this.translations[langParam]) {
            this.currentLanguage = langParam;
        } else {
            // Check localStorage
            const savedLang = localStorage.getItem('preferred-language');
            if (savedLang && this.translations[savedLang]) {
                this.currentLanguage = savedLang;
            } else {
                // Detect browser language
                const browserLang = navigator.language || navigator.userLanguage;
                if (browserLang.startsWith('en')) {
                    this.currentLanguage = 'en-US';
                } else {
                    this.currentLanguage = 'pt-BR';
                }
            }
        }
        
        // Update HTML lang attribute
        document.documentElement.lang = this.currentLanguage;
        
        // Update language selector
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
                btn.classList.remove('opacity-60');
                btn.classList.add('ring-2', 'ring-white');
            } else {
                btn.classList.add('opacity-60');
                btn.classList.remove('ring-2', 'ring-white');
            }
        });
    }

    changeLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLanguage = lang;
            localStorage.setItem('preferred-language', lang);
            document.documentElement.lang = lang;
            this.translate();
            this.updateLanguageSelector();
            this.updateSEO();
        }
    }

    translate() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getTranslation(key);
            if (translation) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });

        // Update dynamic content
        this.updateDynamicContent();
    }

    updateDynamicContent() {
        const t = this.translations[this.currentLanguage];
        
        // Update experience section
        const experienceContainer = document.querySelector('#experience .space-y-6');
        if (experienceContainer && t.experience.jobs) {
            experienceContainer.innerHTML = t.experience.jobs.map(job => `
                <div class="glass-ultra rounded-xl p-6 hover-neon transition-all duration-300">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="font-semibold text-engineering-yellow">${job.title}</h3>
                        <span class="text-sm text-engineering-blue-electric">${job.period}</span>
                    </div>
                    <p class="text-engineering-purple font-medium mb-3">${job.company}</p>
                    <p class="text-gray-300 text-sm leading-relaxed">${job.description}</p>
                </div>
            `).join('');
        }

        // Update skills specialties
        const specialtiesContainer = document.querySelector('#skills .grid.grid-cols-1.gap-4');
        if (specialtiesContainer && t.skills.specialties) {
            specialtiesContainer.innerHTML = t.skills.specialties.map(skill => `
                <div class="flex justify-between items-center glass-ultra rounded-lg p-3">
                    <span class="text-engineering-yellow font-medium">${skill.name}</span>
                    <div class="w-32 bg-engineering-black-light rounded-full h-2">
                        <div class="bg-gradient-electric h-2 rounded-full transition-all duration-1000" style="width: ${skill.level}%"></div>
                    </div>
                </div>
            `).join('');
        }

        // Update languages
        const languagesContainer = document.querySelector('#skills .space-y-3');
        if (languagesContainer && t.skills.languages) {
            languagesContainer.innerHTML = t.skills.languages.map(lang => `
                <div class="flex justify-between">
                    <span class="text-gray-600">${lang.name}</span>
                    <span class="text-sm text-gray-500">${lang.level}</span>
                </div>
            `).join('');
        }

        // Update education
        const educationContainer = document.querySelector('#education .space-y-6');
        if (educationContainer && t.education.degrees) {
            let educationHTML = t.education.degrees.map(degree => `
                <div class="glass-ultra rounded-xl p-6 hover-neon transition-all duration-300">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="font-semibold text-engineering-yellow">${degree.title}</h3>
                        <span class="text-sm text-engineering-blue-electric">${degree.period}</span>
                    </div>
                    <p class="text-engineering-purple font-medium mb-3">${degree.institution}</p>
                    <p class="text-gray-300 text-sm leading-relaxed">${degree.description}</p>
                </div>
            `).join('');

            // Add certifications
            educationHTML += `
                <div class="glass-ultra rounded-xl p-6 hover-neon transition-all duration-300">
                    <h3 class="font-semibold text-engineering-yellow mb-3">${t.education.certifications}</h3>
                    <div class="space-y-2">
                        ${t.education.certs.map(cert => `
                            <div class="flex items-center gap-2">
                                <div class="w-2 h-2 bg-engineering-circuit rounded-full animate-pulse"></div>
                                <span class="text-gray-300 text-sm">${cert}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            educationContainer.innerHTML = educationHTML;
        }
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

    updateSEO() {
        const titles = {
            'pt-BR': 'Beatriz Ferrari | Engenheira',
            'en-US': 'Beatriz Ferrari | Engineer'
        };
        
        document.title = titles[this.currentLanguage];
        
        const descriptions = {
            'pt-BR': 'Beatriz Ferrari - Engenheira especializada em automação industrial e sistemas de energia',
            'en-US': 'Beatriz Ferrari - Engineer specialized in industrial automation and energy systems'
        };
        
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.content = descriptions[this.currentLanguage];
        }
    }
}

// Initialize i18n when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.modernI18n = new ModernI18n();
});
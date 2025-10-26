// Sistema de Internacionalização Completo - Beatriz Ferrari
class I18n {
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
        // Português Brasileiro (pt-BR)
        this.translations['pt-BR'] = {
            // Labels de contato
            labels: {
                email: 'Email',
                phone: 'Telefone',
                location: 'Localização',
                birthday: 'Nascimento'
            },
            // Perfil
            profile: {
                name: 'Beatriz Ferrari',
                title: 'Engenheira Elétrica',
                position: 'Engenheira de Qualidade',
                downloadCV: 'Download CV',
                saveContact: 'Salvar Contato'
            },
            // Contato
            contact: {
                email: 'beatrizcferrari1@gmail.com',
                phone: '+55 (11) 986 613 146',
                location: 'Santo André, SP',
                birthday: '23 de Março, 1992'
            },
            // Abas
            tabs: {
                about: 'Sobre',
                experience: 'Currículo',
                education: 'Educação',
                extracurricular: 'Extracurricular',
                skills: 'Habilidades'
            },
            // Sobre
            about: {
                title: 'Sobre a Beatriz',
                description1: 'Engenheira Elétrica formada pela UFABC, atualmente atuando como Engenheira de Qualidade na Mercedes-Benz do Brasil, uma das maiores montadoras do país no segmento de caminhões.',
                professionalHighlights: 'Destaques Profissionais',
                industryExperience: {
                    title: 'Experiência Industrial',
                    description: '4+ anos na indústria automobilística com expertise em gestão de qualidade, processos produtivos e gestão de projetos.'
                },
                recognition: {
                    title: 'Reconhecimento Profissional',
                    description: 'Múltiplos prêmios por excelência em qualidade e inovação em processos sustentáveis na indústria automobilística.'
                },
                methodology: {
                    title: 'Metodologia Lean Six Sigma',
                    description: 'Certificação Green Belt com aplicação prática em redução de defeitos e otimização de processos industriais.'
                },
                leadership: {
                    title: 'Liderança e Gestão',
                    description: 'Experiência em liderança de equipes multidisciplinares e gestão de projetos de melhoria contínua.'
                },
                coreCompetencies: 'Competências Principais',
                qualityManagement: {
                    title: 'Gestão de Qualidade',
                    description: 'Controle e melhoria contínua'
                },
                projectManagement: {
                    title: 'Gestão de Projetos',
                    description: 'Planejamento e execução'
                },
                leadershipSkill: {
                    title: 'Liderança',
                    description: 'Coordenação de equipes'
                },
                globalVision: {
                    title: 'Visão Global',
                    description: 'Perspectiva internacional'
                },
                linguisticCompetencies: 'Competências Linguísticas'
            },
            // Experiência
            experience: {
                title: 'Experiência Profissional',
                current: 'Atual',
                job1: {
                    title: 'Engenheira de Qualidade',
                    company: 'Mercedes-Benz do Brasil',
                    period: '2021 - Atual',
                    description: 'Responsável pela gestão de qualidade em processos produtivos, implementação de metodologias Lean Six Sigma e liderança de projetos de melhoria contínua.',
                    responsibilities: [
                        'Implementação de sistemas de gestão da qualidade ISO 9001',
                        'Análise de dados e indicadores de performance',
                        'Liderança de equipes multidisciplinares',
                        'Desenvolvimento de processos de melhoria contínua'
                    ]
                },
                job2: {
                    title: 'Engenheira Júnior',
                    company: 'Mercedes-Benz do Brasil',
                    period: '2020 - 2021',
                    description: 'Atuação em projetos de engenharia elétrica e suporte técnico em sistemas industriais.',
                    responsibilities: [
                        'Suporte técnico em sistemas elétricos industriais',
                        'Elaboração de documentação técnica',
                        'Participação em projetos de automação',
                        'Análise de falhas e propostas de melhorias'
                    ]
                }
            },
            // Educação
            education: {
                title: 'Formação Acadêmica',
                degree1: {
                    title: 'Bacharelado em Engenharia Elétrica',
                    institution: 'Universidade Federal do ABC (UFABC)',
                    period: '2015 - 2019',
                    description: 'Formação sólida em sistemas elétricos, eletrônica, automação e controle. Projeto de conclusão focado em sistemas de energia renovável.',
                    highlights: [
                        'Projeto de TCC em Energia Solar Fotovoltaica',
                        'Intercâmbio acadêmico na Universidade Saxion, Holanda',
                        'Participação em projetos de pesquisa em energia renovável',
                        'Monitor de disciplinas de Circuitos Elétricos'
                    ]
                },
                degree2: {
                    title: 'Especialização em Gestão da Qualidade',
                    institution: 'FGV - Fundação Getúlio Vargas',
                    period: '2022 - 2023',
                    description: 'Especialização focada em metodologias de gestão da qualidade, Lean Six Sigma e gestão de processos industriais.',
                    highlights: [
                        'Certificação Lean Six Sigma Green Belt',
                        'Projeto aplicado em redução de defeitos industriais',
                        'Metodologias de melhoria contínua',
                        'Gestão de indicadores de performance'
                    ]
                }
            },
            // Extracurricular
            extracurricular: {
                title: 'Atividades Extracurriculares',
                volunteer: {
                    title: 'Trabalho Voluntário',
                    item1: {
                        title: 'Mentoria em Engenharia para Mulheres',
                        description: 'Mentoria para estudantes de engenharia, focando no desenvolvimento de habilidades técnicas e liderança.'
                    },
                    item2: {
                        title: 'Projeto Energia Sustentável - Comunidades',
                        description: 'Desenvolvimento de soluções de energia renovável para comunidades carentes.'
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
                        description: 'Reconhecimento por implementação de melhorias que resultaram em 15% de redução de defeitos.'
                    },
                    item2: {
                        title: 'Inovação em Processos Sustentáveis',
                        description: 'Prêmio por desenvolvimento de processo que reduziu 20% do consumo energético.'
                    }
                },
                languages: {
                    title: 'Idiomas',
                    portuguese: 'Português',
                    english: 'Inglês',
                    spanish: 'Espanhol',
                    german: 'Alemão'
                }
            },
            // Habilidades
            skills: {
                title: 'Habilidades e Competências',
                technical: {
                    title: 'Competências Tecnológicas'
                },
                office: {
                    title: 'Pacote Office',
                    description: 'Excel, Word, PowerPoint'
                },
                powerbi: {
                    title: 'Power BI',
                    description: 'Análise de Dados'
                },
                autocad: {
                    title: 'AutoCAD',
                    description: 'Desenho Técnico'
                },
                matlab: {
                    title: 'MATLAB',
                    description: 'Simulação e Análise'
                },
                soft: {
                    title: 'Habilidades Interpessoais'
                },
                leadership: {
                    title: 'Liderança',
                    description: 'Experiência em liderar equipes e projetos multidisciplinares.'
                },
                communication: {
                    title: 'Comunicação',
                    description: 'Habilidade para comunicar ideias complexas de forma clara e eficaz.'
                },
                engineering: {
                    title: 'Especialidades de Engenharia'
                },
                electricalSystems: {
                    title: 'Sistemas Elétricos'
                },
                projectManagement: {
                    title: 'Gestão de Projetos'
                },
                industrialAutomation: {
                    title: 'Automação Industrial'
                },
                renewableEnergy: {
                    title: 'Energia Renovável'
                }
            },
            // Níveis de proficiência
            proficiency: {
                native: 'Nativo',
                fluent: 'Fluente (95%)',
                advanced: 'Avançado',
                advancedHigh: 'Avançado (95%)',
                advancedMid: 'Avançado (80%)',
                intermediate: 'Intermediário (50%)',
                intermediateMid: 'Intermediário (80%)',
                basic: 'Básico'
            }
        };

        // English (US)
        this.translations['en-US'] = {
            // Contact labels
            labels: {
                email: 'Email',
                phone: 'Phone',
                location: 'Location',
                birthday: 'Birthday'
            },
            // Profile
            profile: {
                name: 'Beatriz Ferrari',
                title: 'Electrical Engineer',
                position: 'Quality Engineer',
                downloadCV: 'Download CV',
                saveContact: 'Save Contact'
            },
            // Contact
            contact: {
                email: 'beatrizcferrari1@gmail.com',
                phone: '+55 (11) 986 613 146',
                location: 'Santo André, SP',
                birthday: 'March 23rd, 1992'
            },
            // Tabs
            tabs: {
                about: 'About',
                experience: 'Experience',
                education: 'Education',
                extracurricular: 'Extracurricular',
                skills: 'Skills'
            },
            // About
            about: {
                title: 'About Beatriz',
                description1: 'Electrical Engineer graduated from UFABC, currently working as a Quality Engineer at Mercedes-Benz do Brasil, one of the largest truck manufacturers in the country.',
                professionalHighlights: 'Professional Highlights',
                industryExperience: {
                    title: 'Industry Experience',
                    description: '4+ years in the automotive industry with expertise in quality management, production processes, and project management.'
                },
                recognition: {
                    title: 'Professional Recognition',
                    description: 'Multiple awards for excellence in quality and innovation in sustainable processes in the automotive industry.'
                },
                methodology: {
                    title: 'Lean Six Sigma Methodology',
                    description: 'Green Belt certification with practical application in defect reduction and industrial process optimization.'
                },
                leadership: {
                    title: 'Leadership and Management',
                    description: 'Experience in leading multidisciplinary teams and managing continuous improvement projects.'
                },
                coreCompetencies: 'Core Competencies',
                qualityManagement: {
                    title: 'Quality Management',
                    description: 'Control and continuous improvement'
                },
                projectManagement: {
                    title: 'Project Management',
                    description: 'Planning and execution'
                },
                leadershipSkill: {
                    title: 'Leadership',
                    description: 'Team coordination'
                },
                globalVision: {
                    title: 'Global Vision',
                    description: 'International perspective'
                },
                linguisticCompetencies: 'Linguistic Competencies'
            },
            // Experience
            experience: {
                title: 'Professional Experience',
                current: 'Current',
                job1: {
                    title: 'Quality Engineer',
                    company: 'Mercedes-Benz do Brasil',
                    period: '2021 - Current',
                    description: 'Responsible for quality management in production processes, implementation of Lean Six Sigma methodologies and leadership of continuous improvement projects.',
                    responsibilities: [
                        'Implementation of ISO 9001 quality management systems',
                        'Data analysis and performance indicators',
                        'Leadership of multidisciplinary teams',
                        'Development of continuous improvement processes'
                    ]
                },
                job2: {
                    title: 'Junior Engineer',
                    company: 'Mercedes-Benz do Brasil',
                    period: '2020 - 2021',
                    description: 'Work on electrical engineering projects and technical support in industrial systems.',
                    responsibilities: [
                        'Technical support in industrial electrical systems',
                        'Technical documentation development',
                        'Participation in automation projects',
                        'Failure analysis and improvement proposals'
                    ]
                }
            },
            // Education
            education: {
                title: 'Education',
                degree1: {
                    title: 'Bachelor in Electrical Engineering',
                    institution: 'Federal University of ABC (UFABC)',
                    period: '2015 - 2019',
                    description: 'Solid background in electrical systems, electronics, automation and control. Final project focused on renewable energy systems.',
                    highlights: [
                        'Final project on Photovoltaic Solar Energy',
                        'Academic exchange at Saxion University, Netherlands',
                        'Participation in renewable energy research projects',
                        'Teaching assistant for Electrical Circuits courses'
                    ]
                },
                degree2: {
                    title: 'Specialization in Quality Management',
                    institution: 'FGV - Getúlio Vargas Foundation',
                    period: '2022 - 2023',
                    description: 'Specialization focused on quality management methodologies, Lean Six Sigma and industrial process management.',
                    highlights: [
                        'Lean Six Sigma Green Belt Certification',
                        'Applied project in industrial defect reduction',
                        'Continuous improvement methodologies',
                        'Performance indicators management'
                    ]
                }
            },
            // Extracurricular
            extracurricular: {
                title: 'Extracurricular Activities',
                volunteer: {
                    title: 'Volunteer Work',
                    item1: {
                        title: 'Engineering Mentorship for Women',
                        description: 'Mentoring engineering students, focusing on developing technical skills and leadership.'
                    },
                    item2: {
                        title: 'Sustainable Energy Project - Communities',
                        description: 'Development of renewable energy solutions for underserved communities.'
                    }
                },
                courses: {
                    title: 'Courses and Certifications',
                    item1: 'Lean Six Sigma Green Belt',
                    item2: 'Project Management (PMP)',
                    item3: 'Industry 4.0 and IoT',
                    item4: 'Renewable Energy Systems'
                },
                awards: {
                    title: 'Awards and Recognition',
                    item1: {
                        title: 'Excellence in Industrial Quality',
                        description: 'Recognition for implementing improvements that resulted in 15% defect reduction.'
                    },
                    item2: {
                        title: 'Innovation in Sustainable Processes',
                        description: 'Award for developing a process that reduced energy consumption by 20%.'
                    }
                },
                languages: {
                    title: 'Languages',
                    portuguese: 'Portuguese',
                    english: 'English',
                    spanish: 'Spanish',
                    german: 'German'
                }
            },
            // Skills
            skills: {
                title: 'Skills and Competencies',
                technical: {
                    title: 'Technical Competencies'
                },
                office: {
                    title: 'Office Suite',
                    description: 'Excel, Word, PowerPoint'
                },
                powerbi: {
                    title: 'Power BI',
                    description: 'Data Analysis'
                },
                autocad: {
                    title: 'AutoCAD',
                    description: 'Technical Drawing'
                },
                matlab: {
                    title: 'MATLAB',
                    description: 'Simulation and Analysis'
                },
                soft: {
                    title: 'Interpersonal Skills'
                },
                leadership: {
                    title: 'Leadership',
                    description: 'Experience in leading teams and multidisciplinary projects.'
                },
                communication: {
                    title: 'Communication',
                    description: 'Ability to communicate complex ideas clearly and effectively.'
                },
                engineering: {
                    title: 'Engineering Specialties'
                },
                electricalSystems: {
                    title: 'Electrical Systems'
                },
                projectManagement: {
                    title: 'Project Management'
                },
                industrialAutomation: {
                    title: 'Industrial Automation'
                },
                renewableEnergy: {
                    title: 'Renewable Energy'
                }
            },
            // Proficiency levels
            proficiency: {
                native: 'Native',
                fluent: 'Fluent (95%)',
                advanced: 'Advanced',
                advancedHigh: 'Advanced (95%)',
                advancedMid: 'Advanced (80%)',
                intermediate: 'Intermediate (50%)',
                intermediateMid: 'Intermediate (80%)',
                basic: 'Basic'
            }
        };

        // Deutsch (de)
        this.translations['de'] = {
            // Contact labels
            labels: {
                email: 'E-Mail',
                phone: 'Telefon',
                location: 'Standort',
                birthday: 'Geburtstag'
            },
            // Profile
            profile: {
                name: 'Beatriz Ferrari',
                title: 'Elektroingenieurin',
                position: 'Qualitätsingenieurin',
                downloadCV: 'Lebenslauf herunterladen',
                saveContact: 'Kontakt speichern'
            },
            // Contact
            contact: {
                email: 'beatrizcferrari1@gmail.com',
                phone: '+55 (11) 986 613 146',
                location: 'Santo André, SP',
                birthday: '23. März 1992'
            },
            // Tabs
            tabs: {
                about: 'Über mich',
                experience: 'Erfahrung',
                education: 'Ausbildung',
                extracurricular: 'Außerschulisch',
                skills: 'Fähigkeiten'
            },
            // About
            about: {
                title: 'Über Beatriz',
                description1: 'Elektroingenieurin mit Abschluss von der UFABC, derzeit tätig als Qualitätsingenieurin bei Mercedes-Benz do Brasil, einem der größten LKW-Hersteller des Landes.',
                professionalHighlights: 'Berufliche Höhepunkte',
                industryExperience: {
                    title: 'Branchenerfahrung',
                    description: '4+ Jahre in der Automobilindustrie mit Expertise in Qualitätsmanagement, Produktionsprozessen und Projektmanagement.'
                },
                recognition: {
                    title: 'Berufliche Anerkennung',
                    description: 'Mehrere Auszeichnungen für Exzellenz in Qualität und Innovation bei nachhaltigen Prozessen in der Automobilindustrie.'
                },
                methodology: {
                    title: 'Lean Six Sigma Methodik',
                    description: 'Green Belt Zertifizierung mit praktischer Anwendung in Defektreduzierung und industrieller Prozessoptimierung.'
                },
                leadership: {
                    title: 'Führung und Management',
                    description: 'Erfahrung in der Führung multidisziplinärer Teams und dem Management von kontinuierlichen Verbesserungsprojekten.'
                },
                coreCompetencies: 'Kernkompetenzen',
                qualityManagement: {
                    title: 'Qualitätsmanagement',
                    description: 'Kontrolle und kontinuierliche Verbesserung'
                },
                projectManagement: {
                    title: 'Projektmanagement',
                    description: 'Planung und Ausführung'
                },
                leadershipSkill: {
                    title: 'Führung',
                    description: 'Teamkoordination'
                },
                globalVision: {
                    title: 'Globale Vision',
                    description: 'Internationale Perspektive'
                },
                linguisticCompetencies: 'Sprachkompetenzen'
            },
            // Experience
            experience: {
                title: 'Berufserfahrung',
                current: 'Aktuell',
                job1: {
                    title: 'Qualitätsingenieurin',
                    company: 'Mercedes-Benz do Brasil',
                    period: '2021 - Aktuell',
                    description: 'Verantwortlich für Qualitätsmanagement in Produktionsprozessen, Implementierung von Lean Six Sigma-Methoden und Leitung von kontinuierlichen Verbesserungsprojekten.',
                    responsibilities: [
                        'Implementierung von ISO 9001 Qualitätsmanagementsystemen',
                        'Datenanalyse und Leistungsindikatoren',
                        'Führung multidisziplinärer Teams',
                        'Entwicklung kontinuierlicher Verbesserungsprozesse'
                    ]
                },
                job2: {
                    title: 'Junior-Ingenieurin',
                    company: 'Mercedes-Benz do Brasil',
                    period: '2020 - 2021',
                    description: 'Arbeit an Elektrotechnikprojekten und technische Unterstützung in industriellen Systemen.',
                    responsibilities: [
                        'Technische Unterstützung in industriellen Elektrosystemen',
                        'Entwicklung technischer Dokumentation',
                        'Teilnahme an Automatisierungsprojekten',
                        'Fehleranalyse und Verbesserungsvorschläge'
                    ]
                }
            },
            // Education
            education: {
                title: 'Ausbildung',
                degree1: {
                    title: 'Bachelor in Elektrotechnik',
                    institution: 'Bundesuniversität ABC (UFABC)',
                    period: '2015 - 2019',
                    description: 'Solide Grundlage in Elektrosystemen, Elektronik, Automatisierung und Steuerung. Abschlussprojekt mit Fokus auf erneuerbare Energiesysteme.',
                    highlights: [
                        'Abschlussprojekt über Photovoltaik-Solarenergie',
                        'Akademischer Austausch an der Saxion Universität, Niederlande',
                        'Teilnahme an Forschungsprojekten für erneuerbare Energien',
                        'Lehrbeauftragte für Elektrotechnik-Kurse'
                    ]
                },
                degree2: {
                    title: 'Spezialisierung in Qualitätsmanagement',
                    institution: 'FGV - Getúlio Vargas Stiftung',
                    period: '2022 - 2023',
                    description: 'Spezialisierung auf Qualitätsmanagement-Methoden, Lean Six Sigma und industrielles Prozessmanagement.',
                    highlights: [
                        'Lean Six Sigma Green Belt Zertifizierung',
                        'Angewandtes Projekt zur industriellen Defektreduzierung',
                        'Kontinuierliche Verbesserungsmethoden',
                        'Management von Leistungsindikatoren'
                    ]
                }
            },
            // Extracurricular
            extracurricular: {
                title: 'Außerschulische Aktivitäten',
                volunteer: {
                    title: 'Freiwilligenarbeit',
                    item1: {
                        title: 'Ingenieur-Mentoring für Frauen',
                        description: 'Mentoring von Ingenieurstudentinnen mit Fokus auf Entwicklung technischer Fähigkeiten und Führungsqualitäten.'
                    },
                    item2: {
                        title: 'Nachhaltige Energie-Projekt - Gemeinden',
                        description: 'Entwicklung von Lösungen für erneuerbare Energien für benachteiligte Gemeinden.'
                    }
                },
                courses: {
                    title: 'Kurse und Zertifizierungen',
                    item1: 'Lean Six Sigma Green Belt',
                    item2: 'Projektmanagement (PMP)',
                    item3: 'Industrie 4.0 und IoT',
                    item4: 'Erneuerbare Energiesysteme'
                },
                awards: {
                    title: 'Auszeichnungen und Anerkennungen',
                    item1: {
                        title: 'Exzellenz in industrieller Qualität',
                        description: 'Anerkennung für Implementierung von Verbesserungen, die zu 15% Defektreduzierung führten.'
                    },
                    item2: {
                        title: 'Innovation in nachhaltigen Prozessen',
                        description: 'Auszeichnung für Entwicklung eines Prozesses, der den Energieverbrauch um 20% reduzierte.'
                    }
                },
                languages: {
                    title: 'Sprachen',
                    portuguese: 'Portugiesisch',
                    english: 'Englisch',
                    spanish: 'Spanisch',
                    german: 'Deutsch'
                }
            },
            // Skills
            skills: {
                title: 'Fähigkeiten und Kompetenzen',
                technical: {
                    title: 'Technische Kompetenzen'
                },
                office: {
                    title: 'Office-Paket',
                    description: 'Excel, Word, PowerPoint'
                },
                powerbi: {
                    title: 'Power BI',
                    description: 'Datenanalyse'
                },
                autocad: {
                    title: 'AutoCAD',
                    description: 'Technisches Zeichnen'
                },
                matlab: {
                    title: 'MATLAB',
                    description: 'Simulation und Analyse'
                },
                soft: {
                    title: 'Zwischenmenschliche Fähigkeiten'
                },
                leadership: {
                    title: 'Führung',
                    description: 'Erfahrung in der Führung von Teams und multidisziplinären Projekten.'
                },
                communication: {
                    title: 'Kommunikation',
                    description: 'Fähigkeit, komplexe Ideen klar und effektiv zu kommunizieren.'
                },
                engineering: {
                    title: 'Ingenieursspezialisierungen'
                },
                electricalSystems: {
                    title: 'Elektrische Systeme'
                },
                projectManagement: {
                    title: 'Projektmanagement'
                },
                industrialAutomation: {
                    title: 'Industrielle Automatisierung'
                },
                renewableEnergy: {
                    title: 'Erneuerbare Energie'
                }
            },
            // Proficiency levels
            proficiency: {
                native: 'Muttersprache',
                fluent: 'Fließend (95%)',
                advanced: 'Fortgeschritten',
                advancedHigh: 'Fortgeschritten (95%)',
                advancedMid: 'Fortgeschritten (80%)',
                intermediate: 'Mittelstufe (50%)',
                intermediateMid: 'Mittelstufe (80%)',
                basic: 'Grundkenntnisse'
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
                if (browserLang.startsWith('pt')) {
                    this.currentLanguage = 'pt-BR';
                } else if (browserLang.startsWith('de')) {
                    this.currentLanguage = 'de';
                } else {
                    this.currentLanguage = 'en-US';
                }
            }
        }
        
        // Update HTML lang attribute
        document.documentElement.lang = this.currentLanguage;
        
        // Update language selector
        const selector = document.getElementById('language-select');
        if (selector) {
            selector.value = this.currentLanguage;
        }
    }

    setupLanguageSelector() {
        const selector = document.getElementById('language-select');
        if (selector) {
            selector.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
        }
    }

    changeLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLanguage = lang;
            localStorage.setItem('preferred-language', lang);
            document.documentElement.lang = lang;
            this.translate();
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
        
        // Populate dynamic content
        this.populateExperience();
        this.populateEducation();
    }

    populateExperience() {
        const container = document.getElementById('experience-content');
        if (!container) return;

        const experience = this.translations[this.currentLanguage].experience;
        
        container.innerHTML = `
            <!-- Job 1 -->
            <div class="glass-ultra rounded-xl p-6 hover-neon transition-all duration-300">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h3 class="text-xl font-semibold text-engineering-purple mb-1">${experience.job1.title}</h3>
                        <p class="text-engineering-yellow font-medium">${experience.job1.company}</p>
                    </div>
                    <span class="text-sm text-engineering-blue-electric glass-blue px-3 py-1 rounded-full">
                        ${experience.job1.period}
                    </span>
                </div>
                <p class="text-gray-300 mb-4">${experience.job1.description}</p>
                <ul class="space-y-2">
                    ${experience.job1.responsibilities.map(resp => 
                        `<li class="flex items-start gap-2">
                            <div class="w-2 h-2 bg-engineering-circuit rounded-full mt-2 flex-shrink-0"></div>
                            <span class="text-gray-300 text-sm">${resp}</span>
                        </li>`
                    ).join('')}
                </ul>
            </div>
            
            <!-- Job 2 -->
            <div class="glass-ultra rounded-xl p-6 hover-neon transition-all duration-300">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h3 class="text-xl font-semibold text-engineering-purple mb-1">${experience.job2.title}</h3>
                        <p class="text-engineering-yellow font-medium">${experience.job2.company}</p>
                    </div>
                    <span class="text-sm text-engineering-blue-electric glass-blue px-3 py-1 rounded-full">
                        ${experience.job2.period}
                    </span>
                </div>
                <p class="text-gray-300 mb-4">${experience.job2.description}</p>
                <ul class="space-y-2">
                    ${experience.job2.responsibilities.map(resp => 
                        `<li class="flex items-start gap-2">
                            <div class="w-2 h-2 bg-engineering-circuit rounded-full mt-2 flex-shrink-0"></div>
                            <span class="text-gray-300 text-sm">${resp}</span>
                        </li>`
                    ).join('')}
                </ul>
            </div>
        `;
    }

    populateEducation() {
        const container = document.getElementById('education-content');
        if (!container) return;

        const education = this.translations[this.currentLanguage].education;
        
        container.innerHTML = `
            <!-- Degree 1 -->
            <div class="glass-ultra rounded-xl p-6 hover-neon transition-all duration-300">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h3 class="text-xl font-semibold text-engineering-purple mb-1">${education.degree1.title}</h3>
                        <p class="text-engineering-yellow font-medium">${education.degree1.institution}</p>
                    </div>
                    <span class="text-sm text-engineering-blue-electric glass-blue px-3 py-1 rounded-full">
                        ${education.degree1.period}
                    </span>
                </div>
                <p class="text-gray-300 mb-4">${education.degree1.description}</p>
                <ul class="space-y-2">
                    ${education.degree1.highlights.map(highlight => 
                        `<li class="flex items-start gap-2">
                            <div class="w-2 h-2 bg-engineering-circuit rounded-full mt-2 flex-shrink-0"></div>
                            <span class="text-gray-300 text-sm">${highlight}</span>
                        </li>`
                    ).join('')}
                </ul>
            </div>
            
            <!-- Degree 2 -->
            <div class="glass-ultra rounded-xl p-6 hover-neon transition-all duration-300">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h3 class="text-xl font-semibold text-engineering-purple mb-1">${education.degree2.title}</h3>
                        <p class="text-engineering-yellow font-medium">${education.degree2.institution}</p>
                    </div>
                    <span class="text-sm text-engineering-blue-electric glass-blue px-3 py-1 rounded-full">
                        ${education.degree2.period}
                    </span>
                </div>
                <p class="text-gray-300 mb-4">${education.degree2.description}</p>
                <ul class="space-y-2">
                    ${education.degree2.highlights.map(highlight => 
                        `<li class="flex items-start gap-2">
                            <div class="w-2 h-2 bg-engineering-circuit rounded-full mt-2 flex-shrink-0"></div>
                            <span class="text-gray-300 text-sm">${highlight}</span>
                        </li>`
                    ).join('')}
                </ul>
            </div>
        `;
    }

    getTranslation(key) {
        const keys = key.split('.');
        let translation = this.translations[this.currentLanguage];
        
        for (const k of keys) {
            if (translation && translation[k]) {
                translation = translation[k];
            } else {
                console.warn(`Translation not found for key: ${key} in language: ${this.currentLanguage}`);
                return null;
            }
        }
        
        return translation;
    }

    updateSEO() {
        // Update page title
        const titles = {
            'pt-BR': 'Beatriz Ferrari - Engenheira Elétrica | Currículo Profissional',
            'en-US': 'Beatriz Ferrari - Electrical Engineer | Professional Resume',
            'de': 'Beatriz Ferrari - Elektroingenieurin | Professioneller Lebenslauf'
        };
        
        document.title = titles[this.currentLanguage];
        
        // Update meta description
        const descriptions = {
            'pt-BR': 'Currículo de Beatriz Ferrari, Engenheira Elétrica e de Qualidade na Mercedes-Benz. Especialista em Lean Six Sigma, gestão de projetos e inovação sustentável.',
            'en-US': 'Resume of Beatriz Ferrari, Electrical and Quality Engineer at Mercedes-Benz. Specialist in Lean Six Sigma, project management and sustainable innovation.',
            'de': 'Lebenslauf von Beatriz Ferrari, Elektro- und Qualitätsingenieurin bei Mercedes-Benz. Spezialistin für Lean Six Sigma, Projektmanagement und nachhaltige Innovation.'
        };
        
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.content = descriptions[this.currentLanguage];
        }
    }
}

// Initialize i18n when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.i18n = new I18n();
});
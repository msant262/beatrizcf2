/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./assets/**/*.{js,css}",
    "./**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        'engineering': {
          // Paleta Principal Ultra-Moderna 2025
          'purple': '#8b5cf6',           // Roxo vibrante principal
          'purple-light': '#a78bfa',     // Roxo claro para destaques
          'purple-dark': '#581c87',      // Roxo escuro para profundidade
          'purple-neon': '#c084fc',      // Roxo neon para efeitos
          
          'black': '#0f0f23',            // Preto profundo principal
          'black-light': '#1a1a2e',      // Preto suave para variações
          'black-carbon': '#16213e',     // Preto carbono técnico
          
          'yellow': '#fbbf24',           // Amarelo técnico principal
          'yellow-bright': '#f59e0b',    // Amarelo brilhante
          'yellow-electric': '#fcd34d',  // Amarelo elétrico
          'yellow-neon': '#facc15',      // Amarelo neon
          
          'blue': '#3b82f6',             // Azul técnico principal
          'blue-electric': '#06b6d4',    // Azul elétrico (ciano)
          'blue-steel': '#0ea5e9',       // Azul aço
          'blue-neon': '#60a5fa',        // Azul neon
          
          // Cores Técnicas Especializadas
          'circuit': '#10b981',          // Verde circuito
          'steel': '#6b7280',            // Cinza aço
          'electric': '#06b6d4',         // Ciano elétrico
          'copper': '#ea580c',           // Cobre técnico
          'silver': '#e5e7eb',           // Prata metálica
          'gold': '#f59e0b',             // Ouro técnico
          
          // Cores Legadas (mantidas para compatibilidade)
          'lavender': '#C7D2FE',
          'lavender-light': '#E0E7FF',
          'dark-blue': '#1E40AF',
          'yellow-light': '#FDE68A',
          'yellow-dark': '#F59E0B',
          'white': '#FFFFFF',
          'gray-light': '#F8FAFC',
          'gray-medium': '#E2E8F0',
          'gray-dark': '#334155',
          'gray-darker': '#1E293B'
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        'mono': ['JetBrains Mono', 'Fira Code', 'Monaco', 'Consolas', 'monospace'],
        'display': ['Inter', 'system-ui', 'sans-serif']
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }]
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'slide-down': 'slideDown 0.8s ease-out',
        'slide-left': 'slideLeft 0.8s ease-out',
        'slide-right': 'slideRight 0.8s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      },
      boxShadow: {
        'engineering': '0 4px 6px -1px rgba(107, 70, 193, 0.1), 0 2px 4px -1px rgba(107, 70, 193, 0.06)',
        'engineering-lg': '0 10px 15px -3px rgba(107, 70, 193, 0.1), 0 4px 6px -2px rgba(107, 70, 193, 0.05)',
        'engineering-xl': '0 20px 25px -5px rgba(107, 70, 193, 0.1), 0 10px 10px -5px rgba(107, 70, 193, 0.04)'
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'engineering-pattern': 'linear-gradient(45deg, transparent 35%, rgba(107, 70, 193, 0.1) 35%, rgba(107, 70, 193, 0.1) 65%, transparent 65%), linear-gradient(-45deg, transparent 35%, rgba(37, 99, 235, 0.1) 35%, rgba(37, 99, 235, 0.1) 65%, transparent 65%)',
        'blueprint-grid': 'linear-gradient(rgba(107, 70, 193, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(107, 70, 193, 0.1) 1px, transparent 1px)'
      },
      backgroundSize: {
        'pattern': '20px 20px',
        'grid': '20px 20px'
      }
    }
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.text-shadow': {
          textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
        },
        '.text-shadow-lg': {
          textShadow: '4px 4px 8px rgba(0,0,0,0.2)'
        },
        '.engineering-gradient': {
          background: 'linear-gradient(135deg, #6B46C1 0%, #2563EB 100%)'
        },
        '.engineering-gradient-text': {
          background: 'linear-gradient(135deg, #6B46C1 0%, #2563EB 100%)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text'
        }
      }
      addUtilities(newUtilities)
    }
  ]
}
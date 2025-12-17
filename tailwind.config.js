/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          green: '#4CAF50',
          deepGreen: '#2E7D32',
          lightGreen: '#81C784',
          lime: '#9CCC65',
          mint: '#A5D6A7',
          aqua: '#26A69A',
          deepTeal: '#00897B',
        },
        background: {
          page: '#F5F2ED',
          surface: '#FFFFFF',
          muted: '#E8E3D8',
          beige: '#D7CCC8',
        },
        text: {
          primary: '#1B1B1B',
          secondary: '#424242',
          muted: '#757575',
          onPrimary: '#FFFFFF',
          onSurface: '#1B1B1B',
        },
        semantic: {
          success: '#4CAF50',
          warning: '#FFA726',
          danger: '#E53935',
          info: '#42A5F5',
        },
      },
      fontFamily: {
        heading: ['Satoshi', 'Aeonik', 'Poppins', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        body: ['Inter', 'Manrope', 'DM Sans', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['SFMono-Regular', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
      },
      fontSize: {
        h1: ['64px', { lineHeight: '72px', fontWeight: '700' }],
        h2: ['48px', { lineHeight: '56px', fontWeight: '700' }],
        h3: ['32px', { lineHeight: '40px', fontWeight: '600' }],
        h4: ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        body: ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        caption: ['12px', { lineHeight: '16px', fontWeight: '400' }],
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        xxl: '48px',
        section: '72px',
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        round: '9999px',
      },
      boxShadow: {
        sm: '0 1px 4px rgba(0,0,0,0.06)',
        md: '0 8px 24px rgba(0,0,0,0.08)',
        lg: '0 20px 40px rgba(0,0,0,0.10)',
        glow: '0 8px 30px rgba(76,175,80,0.15)',
        'glow-hover': '0 12px 36px rgba(76,175,80,0.20)',
      },
      backgroundImage: {
        'gradient-cta': 'linear-gradient(135deg, #4CAF50 0%, #81C784 100%)',
        'gradient-hero': 'linear-gradient(180deg, rgba(129,199,132,0.08) 0%, rgba(76,175,80,0.04) 100%)',
        'gradient-glass': 'linear-gradient(180deg, rgba(255,255,255,0.62), rgba(255,255,255,0.45))',
      },
      backdropBlur: {
        glass: '12px',
      },
      transitionDuration: {
        fast: '150ms',
        normal: '280ms',
        slow: '400ms',
        long: '600ms',
      },
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.22,1,0.36,1)',
        sharp: 'cubic-bezier(0.4,0,1,1)',
        gentle: 'cubic-bezier(0.2,0.9,0.1,1)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(-6px)' },
          '50%': { transform: 'translateY(6px)' },
        },
        pulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.03)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '1' },
        },
        drawLine: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        bounceIn: {
          '0%': { opacity: '0', transform: 'scale(0.3)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulse: 'pulse 3s ease-in-out infinite',
        fadeInUp: 'fadeInUp 280ms cubic-bezier(0.22,1,0.36,1)',
        slideInLeft: 'slideInLeft 280ms cubic-bezier(0.22,1,0.36,1)',
        slideInRight: 'slideInRight 280ms cubic-bezier(0.22,1,0.36,1)',
        slideInDown: 'slideInDown 280ms cubic-bezier(0.22,1,0.36,1)',
        glowPulse: 'glowPulse 6s ease-in-out infinite',
        scaleIn: 'scaleIn 280ms cubic-bezier(0.22,1,0.36,1)',
        bounceIn: 'bounceIn 600ms cubic-bezier(0.68,-0.55,0.265,1.55)',
        shimmer: 'shimmer 2s linear infinite',
        wiggle: 'wiggle 400ms ease-in-out',
        fadeIn: 'fadeIn 400ms ease-in-out',
      },
    },
  },
  plugins: [],
};

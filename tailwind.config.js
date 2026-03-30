/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    content: [
        './pages/**/*.{js,jsx}',
        './components/**/*.{js,jsx}',
        './app/**/*.{js,jsx}',
        './src/**/*.{js,jsx}',
    ],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px',
            },
        },
        extend: {
            colors: {
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',

                // TAMAMEN YENİ: "Imperial Construction" Paleti
                construction: {
                    DEFAULT: '#0f4c81', // Classic Blue (Güven veren kurumsal mavi)
                    accent: '#38bdf8',  // Sky Blue (Modern cam giydirme binaları temsil eder)
                    steel: '#64748b',   // Metalik Çelik Grisi
                    platinum: '#f8fafc', // Platin/Beyaz (Zemin için)
                    navy: '#0c2137',    // Gece Mavisi (Başlıklar ve derinlik için)
                    silver: '#e2e8f0',  // Gümüş (Border ve hafif detaylar için)
                },

                // Mevcut 'crane' sınıflarını bozmadan yeni temaya eşliyoruz
                crane: {
                    black: '#0a192f',    // Saf siyah yerine derin okyanus laciverti
                    orange: '#38bdf8',   // Turuncu yerine artık "Cam Mavisi" gelecek
                    darkGray: '#1e293b', // Slate 800
                    lightGray: '#f1f5f9', // Slate 100
                },

                primary: {
                    DEFAULT: '#0f4c81', // Imperial Blue
                    foreground: '#ffffff',
                },
                secondary: {
                    DEFAULT: '#e2e8f0', // Silver
                    foreground: '#0f172a',
                },
                destructive: {
                    DEFAULT: '#e11d48', // Crimson
                    foreground: '#ffffff',
                },
                muted: {
                    DEFAULT: '#f1f5f9',
                    foreground: '#475569',
                },
                accent: {
                    DEFAULT: '#38bdf8', // Sky Blue
                    foreground: '#0f172a',
                },
                popover: {
                    DEFAULT: '#ffffff',
                    foreground: '#0f172a',
                },
                card: {
                    DEFAULT: '#ffffff',
                    foreground: '#0f172a',
                },
            },
            borderRadius: {
                // Daha keskin ve kurumsal "Mimari" hatlar
                none: '0',
                sm: '0.125rem',
                DEFAULT: '0.25rem',
                md: '0.375rem',
                lg: '0.5rem',
                xl: '0.75rem',
                '2xl': '1rem',
            },
            keyframes: {
                'accordion-down': {
                    from: { height: 0 },
                    to: { height: 'var(--radix-accordion-content-height)' },
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: 0 },
                },
                // Bina yükselme efekti (Scale + Opacity)
                'structure-build': {
                    '0%': { opacity: '0', transform: 'scale(0.95) translateY(20px)' },
                    '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                'build': 'structure-build 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            },
        },
    },
    plugins: [require('tailwindcss-animate')],
};
/** @type {import('tailwindcss').Config} */
Module.exports = {
    content: ['./Build/*.html'],
    theme: {
        extend: {
            screens: {
                'widescreen' : { 'raw': '(min-aspect-ratio: 3/2)' },
                'tall-screen' : { 'raw': '(min-aspect-ratio: 13/20)' }
            }
        }
    },
    plugins: []
}
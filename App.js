// Bridge file for Expo AppEntry to find the project's root App component.
// It forwards the default export from `app/App.tsx` in a CommonJS-friendly way.
module.exports = require('./app/App').default || require('./app/App');

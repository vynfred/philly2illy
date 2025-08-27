// Firebase Configuration and Initialization

// Firebase configuration object
// Note: These are public configuration values and are safe to expose
const firebaseConfig = {
  apiKey: "your-api-key-here",
  authDomain: "philly2illy-dj.firebaseapp.com",
  projectId: "philly2illy-dj",
  storageBucket: "philly2illy-dj.appspot.com",
  messagingSenderId: "your-sender-id-here",
  appId: "your-app-id-here",
  measurementId: "your-measurement-id-here"
};

// Initialize Firebase (will be loaded from CDN)
let app;
let analytics;

// Function to initialize Firebase
function initializeFirebase() {
  try {
    // Check if Firebase is loaded
    if (typeof firebase === 'undefined') {
      console.error('Firebase SDK not loaded. Please check your script tags.');
      return false;
    }

    // Initialize Firebase
    app = firebase.initializeApp(firebaseConfig);
    
    // Initialize Analytics if available
    if (firebase.analytics) {
      analytics = firebase.analytics(app);
      console.log('Firebase Analytics initialized');
    }
    
    console.log('Firebase initialized successfully');
    return true;
  } catch (error) {
    console.error('Error initializing Firebase:', error);
    return false;
  }
}

// Function to get Firebase app instance
function getFirebaseApp() {
  return app;
}

// Function to get Analytics instance
function getAnalytics() {
  return analytics;
}

// Function to log custom events
function logEvent(eventName, eventParameters = {}) {
  if (analytics) {
    firebase.analytics().logEvent(eventName, eventParameters);
  }
}

// Initialize Firebase when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeFirebase();
});

// Export functions for use in other modules
window.FirebaseConfig = {
  initialize: initializeFirebase,
  getApp: getFirebaseApp,
  getAnalytics: getAnalytics,
  logEvent: logEvent
};

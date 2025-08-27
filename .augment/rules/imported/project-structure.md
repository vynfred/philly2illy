---
type: "manual"
---

# Project Structure Guide

## File Organization

```
philly2illy/
├── public/                 # Static files served by Firebase Hosting
│   ├── index.html         # Main HTML file
│   ├── css/
│   │   ├── reset.css      # CSS reset/normalize
│   │   ├── variables.css  # CSS custom properties
│   │   └── main.css       # Main stylesheet
│   ├── js/
│   │   ├── firebase-config.js  # Firebase initialization
│   │   ├── contact-form.js     # Contact form logic
│   │   └── main.js            # Main JavaScript
│   └── assets/
│       ├── images/        # Optimized images
│       └── icons/         # SVG icons
├── functions/             # Firebase Cloud Functions
│   ├── index.js          # Contact form handler
│   └── package.json      # Functions dependencies
├── docs/                 # Project documentation
│   ├── development-rules.md
│   └── project-structure.md
├── firebase.json         # Firebase configuration
├── .firebaserc          # Firebase project settings
└── package.json         # Project dependencies
```

## Component Breakdown

### HTML Sections
- Header with navigation
- Hero section with DJ intro
- Gallery/portfolio section
- Testimonials section
- Contact form section
- Footer

### CSS Organization
- Variables (colors, fonts, spacing)
- Reset/base styles
- Layout components
- Section-specific styles
- Responsive breakpoints
- Animations/transitions

### JavaScript Modules
- Firebase configuration
- Contact form validation
- Image gallery functionality
- Smooth scrolling navigation
- Mobile menu toggle
---
type: "manual"
---

# Development Rules for Philly2Illy DJ Website

## Code Standards & Conventions

### File Naming
- Use kebab-case for files: `contact-form.js`, `hero-section.css`
- Use descriptive names: `dj-gallery.html` not `gallery.html`
- Image files: `hero-background.jpg`, `dj-profile-photo.png`

### HTML Standards
- Use semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- Include proper meta tags for SEO and mobile
- Use meaningful `id` and `class` names
- Always include `alt` attributes for images
- Validate HTML before deployment

### CSS Standards
- Use CSS custom properties (variables) for colors, fonts, spacing
- Mobile-first responsive design approach
- Use CSS Grid and Flexbox for layouts
- Follow BEM methodology for class naming: `.hero__title`, `.contact-form__input`
- Group related styles together with comments
- Use `rem` units for typography, `px` for borders

### JavaScript Standards
- Use ES6+ features (const/let, arrow functions, async/await)
- No jQuery - vanilla JavaScript only
- Use modules for code organization
- Handle errors gracefully with try/catch
- Add loading states for async operations
- Comment complex logic

## Project Structure Rules

### Directory Organization
```
/
├── public/
│   ├── index.html
│   ├── css/
│   │   ├── reset.css
│   │   ├── variables.css
│   │   └── main.css
│   ├── js/
│   │   ├── firebase-config.js
│   │   ├── contact-form.js
│   │   └── main.js
│   └── assets/
│       ├── images/
│       └── icons/
├── functions/
│   ├── index.js
│   └── package.json
├── firebase.json
└── .firebaserc
```

## Firebase & Deployment Rules

### Firebase Configuration
- Keep API keys in environment variables for production
- Use Firebase Hosting for static files
- Use Firebase Functions for contact form backend
- Enable Firebase Analytics
- Set up proper security rules

### Deployment Process
1. Test locally with `firebase serve`
2. Build/minify assets for production
3. Deploy with `firebase deploy`
4. Test live site functionality
5. Monitor Firebase console for errors

## Design Implementation Rules

### Visual Consistency
- Match the provided mockup exactly
- Use consistent spacing (8px grid system)
- Maintain color scheme throughout
- Ensure readable contrast ratios
- Test on multiple screen sizes

### Performance Requirements
- Images optimized and properly sized
- CSS/JS minified for production
- Lazy loading for below-fold content
- Page load time under 3 seconds
- Lighthouse score above 90

## Contact Form Rules

### Frontend Validation
- Required field validation
- Email format validation
- Character limits on text areas
- Real-time validation feedback
- Prevent double submissions

### Backend Processing
- Server-side validation
- Rate limiting (max 5 submissions per hour per IP)
- Email sanitization
- Error logging
- Success/failure responses

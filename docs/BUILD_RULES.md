# Philly2Illy Website Build Rules & Guidelines

## Design System Rules

### Color Palette
- Primary: #ff6b35 (Orange/Red accent)
- Secondary: #00ff00 (Neon Green accent) 
- Background: Dark gradient (#1a1a1a to #2d2d2d)
- Text: White (#ffffff) primary, light gray (#cccccc) secondary
- Paint splatter: Multi-color gradients (red-orange-yellow-green spectrum)

### Typography
- Headers: Bold, modern sans-serif (Montserrat/Roboto)
- Body: Clean sans-serif, high contrast on dark background
- Logo: Use provided Philly2Illy logo assets from `/public/assets/`

### Asset Management
**Required Assets in `/public/assets/`:**
- `Philly2illy-website-landscapelogo.png` - Main landscape logo for header
- `Philly2illy-website-knockout.png` - White version for dark backgrounds
- `Philly2illy-website-hero.png` - DJ headshot for hero and about sections
- `Philly2illy-website-green.png` - Green paint splatter decorations to the right of testimonials
- `Philly2illy-website-red.png` - Red paint splatter decorations to the left of testimonials
- `Philly2illy-website-socialbg.png` - behind the social media carousel

### Layout Structure
1. **Header/Navigation**: Fixed top nav with logo and menu items
2. **Hero Section**: Large background image with DJ photo, tagline, CTA button
3. **Media Gallery**: Carousel showing social media posts/event photos
4. **Testimonials**: Client quotes with paint splatter backgrounds
5. **Contact Form**: Simple form with DJ photo and paint splatter frame

## Component Rules

### Navigation
- Fixed header with transparent background, solid on scroll
- Logo: Use `logo.png` or `logo-knockout.png` from assets
- Menu items: About Philly2Illy, Media Gallery, Contact for Booking
- Mobile hamburger menu required
- Smooth scroll to sections

### Hero Section
- Full viewport height
- Background: Use `hero-image.png` from assets
- Overlay text: "DJ Philly2Illy is your entertainment to make any event unforgettable..."
- Primary CTA: "Book Phil" button (orange/red)
- Paint splatter decorative elements using `paint-green.png` and `paint-red.png`

### Media Carousel
- Title: "See Phil in Action"
- Auto-advancing image/video carousel
- Navigation arrows and dots
- Social media integration preferred
- Paint splatter frame using existing paint assets
- "See more videos" CTA button

### Testimonials
- Client quotes with attribution
- Background: `paint-green.png` or `paint-red.png`
- Rotating/sliding testimonials
- Location and event type context

### Contact Form
- DJ photo using `hero-image.png` with paint splatter frame
- Fields: Name, Email, Phone, Event Type, Message
- "Submit" button matching brand colors
- Form validation and success states
- Integration with email service (Formspree)

## Paint Splatter Implementation Rules


## button styles
use this gradient pattern: e1382c > ea7035


### Positioning Guidelines
- Hero section: `pilly2illy-website-hero.png`

- Testimonials: Paint splatters as background accents use the ones provided
- Contact form: Paint splatter around DJ photo se the ones provided
- Various rotations and opacity levels for visual interest

### Logo Implementation
```css
.header__logo {
  background-image: url('../assets/philly2illy-website-landscapelogo.png');
  width: 200px;
  height: 80px;
  background-size: contain;
  background-repeat: no-repeat;
}

/* Knockout version for dark backgrounds */
.header__logo--knockout {
  background-image: url('../assets/philly2illy-website-logo-knockout.png');
}
```

## Technical Rules

### Performance
- Optimize paint splatter PNGs for web (compress while maintaining transparency)
- Use WebP versions with PNG fallbacks
- Lazy loading for carousel images
- Minified CSS/JS
- CDN delivery for assets
- Mobile-first responsive design

### Asset Optimization
- Paint splatter images: Maintain transparency, optimize file size
- Logo assets: Multiple sizes for different breakpoints
- DJ photos: Responsive image sets with srcset
- Preload critical paint splatter assets used above fold

## File Structure Rules

### Asset Organization
```
public/assets/
├── logo.png
├── logo-knockout.png
├── hero-image.png
├── paint-green.png
├── paint-red.png
└── [additional paint variations]
```

### CSS Organization
```
public/css/
├── variables.css (design tokens, asset paths)
├── components.css (paint splatter utilities)
└── main.css (layout and sections)
```

## Development Rules

### CSS Guidelines
- Define paint splatter utility classes for reusability
- Use CSS custom properties for asset paths
- Mobile-first media queries
- CSS Grid for layout, Flexbox for components
- Paint splatter effects via background-image properties

### Paint Splatter Utility Classes
```css
.paint-green { background-image: url('../assets/philly2illy-website-paint-green.png'); }
.paint-red { background-image: url('../assets/philly2illy-website-paint-red.png'); }

.paint-small { width: 150px; height: 150px; }
.paint-medium { width: 300px; height: 300px; }
.paint-large { width: 500px; height: 500px; }

.paint-rotate-15 { transform: rotate(15deg); }
.paint-rotate-45 { transform: rotate(45deg); }
.paint-fade { opacity: 0.6; }
```

## Quality Assurance Rules

### Asset Testing Checklist
- [ ] All paint splatter images load correctly from `/public/assets/`
- [ ] Logo displays properly at all breakpoints
- [ ] Paint splatter transparency works on all backgrounds
- [ ] Asset optimization doesn't break visual quality
- [ ] Hero image displays correctly

### Visual Consistency
- Paint splatter placement matches design mockup
- Logo sizing consistent across pages/sections
- Color gradients in paint splatters preserved
- Rotation and opacity effects applied correctly

## Brand Asset Guidelines

### Logo Usage
- Primary logo (`philly2illy-website-landscapelogo.png`) for headers and main branding
- Knockout logo (`philly2illy-website-logo-knockout.png`) for dark backgrounds
- Maintain aspect ratio, never stretch or distort
- Minimum size: 100px width for readability

### Paint Splatter Effects
- Use `philly2illy-website-paint-green.png` and `philly2paint-red.png` from assets folder
- Maintain original colors and gradients
- Apply rotations and opacity for variety
- Layer multiple splatters for complex compositions
- Ensure paint effects enhance, don't overwhelm content

### DJ Photo Usage
- Use `philly2illy-website-hero.png` for hero section and contact form
- Maintain professional quality and aspect ratio
- Apply paint splatter frames as decorative elements
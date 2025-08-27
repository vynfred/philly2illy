# Philly2Illy Style Guide

Based on the reference design from `Philly2illy-home.png`, this style guide defines the visual identity and design system for the Philly2Illy DJ website.

## Visual Identity

### Brand Personality
- **Energetic**: Vibrant colors and dynamic paint splatter effects
- **Professional**: Clean typography and structured layouts
- **Creative**: Artistic paint splash elements and gradients
- **Modern**: Contemporary design with bold visual elements

## Color Palette

### Primary Colors
- **Vibrant Green**: `#7CB342` (Primary brand color)
- **Electric Orange**: `#FF5722` (Secondary accent)
- **Bright Yellow**: `#FFC107` (Tertiary accent)
- **Hot Pink/Red**: `#E91E63` (Accent highlight)

### Gradient Colors
- **Green to Yellow**: `linear-gradient(135deg, #7CB342 0%, #FFC107 100%)`
- **Orange to Red**: `linear-gradient(135deg, #FF5722 0%, #E91E63 100%)`
- **Rainbow Splash**: `linear-gradient(135deg, #7CB342 0%, #FFC107 25%, #FF5722 50%, #E91E63 100%)`

### Neutral Colors
- **Dark Background**: `#1A1A1A` (Main dark background)
- **Medium Gray**: `#333333` (Secondary backgrounds)
- **Light Gray**: `#666666` (Text on dark backgrounds)
- **White**: `#FFFFFF` (Primary text and highlights)

## Typography

### Primary Font
- **Headings**: Bold, modern sans-serif (Poppins or similar)
- **Body Text**: Clean, readable sans-serif (Inter or similar)
- **Accent Text**: Bold weight for emphasis

### Font Hierarchy
- **H1 (Hero Title)**: 48-72px, Bold, White
- **H2 (Section Titles)**: 36-48px, Bold, White
- **H3 (Subsections)**: 24-32px, Semi-bold
- **Body Text**: 16-18px, Regular
- **Small Text**: 14px, Regular

## Visual Elements

### Paint Splatter Effects
- **Organic Shapes**: Irregular paint splash borders
- **Color Variations**: Multi-colored splatters using brand palette
- **Transparency**: Semi-transparent overlays for depth
- **Animation**: Subtle movement or fade-in effects

### Buttons
- **Primary Button**: Bright gradient background with rounded corners
- **Hover State**: Slight scale increase and glow effect
- **Text**: Bold white text with good contrast

### Cards/Sections
- **Background**: Dark with subtle gradients
- **Borders**: Paint splatter edge effects
- **Shadows**: Soft drop shadows for depth
- **Spacing**: Generous padding and margins

## Layout Principles

### Grid System
- **Container**: Max-width 1200px, centered
- **Columns**: Flexible grid based on content needs
- **Spacing**: Consistent 16px, 24px, 32px, 48px increments

### Sections
- **Hero**: Full-screen with large background image/video
- **Content Sections**: Alternating dark backgrounds with splatter accents
- **Gallery**: Grid layout with hover effects
- **Contact**: Prominent form with artistic background

## Interactive Elements

### Navigation
- **Style**: Clean, minimal with hover effects
- **Mobile**: Hamburger menu with slide-out panel
- **Active State**: Underline or color change

### Forms
- **Input Fields**: Dark backgrounds with bright borders
- **Labels**: Clear, contrasting text
- **Validation**: Color-coded feedback

### Gallery
- **Hover Effects**: Scale and overlay effects
- **Lightbox**: Dark overlay with navigation
- **Thumbnails**: Consistent sizing with rounded corners

## Asset Usage

### Logo Variations
- **Primary Logo**: `Philly2illy-website-landscapelogo.png` (Header)
- **Knockout Version**: `Philly2illy-website-knockout.png` (Dark backgrounds)
- **Color Variations**: Green and red versions for different contexts

### Background Elements
- **Paint Splatters**: Use the colorful splatter graphics as section dividers
- **Gradients**: Apply brand color gradients to backgrounds and overlays
- **Textures**: Subtle paint texture overlays for depth

## Responsive Design

### Breakpoints
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

### Adaptations
- **Typography**: Scale down font sizes proportionally
- **Spacing**: Reduce margins and padding on smaller screens
- **Layout**: Stack elements vertically on mobile
- **Images**: Optimize and resize for different screen densities

## Animation Guidelines

### Micro-interactions
- **Hover Effects**: Subtle scale (1.05x) and color transitions
- **Button Presses**: Quick scale down (0.95x) feedback
- **Form Focus**: Smooth border color transitions

### Page Transitions
- **Scroll Animations**: Fade-in and slide-up effects
- **Loading States**: Smooth skeleton screens or spinners
- **Navigation**: Smooth scrolling between sections

## Accessibility

### Color Contrast
- Ensure 4.5:1 contrast ratio for normal text
- Use 3:1 contrast ratio for large text
- Provide alternative text for decorative elements

### Interactive Elements
- Clear focus indicators
- Sufficient touch target sizes (44px minimum)
- Keyboard navigation support

## Implementation Notes

### CSS Custom Properties
All colors, fonts, and spacing values should be defined as CSS custom properties in `variables.css` for easy maintenance and theming.

### Performance
- Optimize paint splatter graphics for web
- Use CSS gradients where possible instead of images
- Implement lazy loading for gallery images

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Graceful degradation for older browsers
- Progressive enhancement for advanced features

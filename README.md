# Philly2Illy DJ Website

A professional DJ website built with Firebase Hosting and Cloud Functions.

## Project Structure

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
├── firebase.json         # Firebase configuration
├── .firebaserc          # Firebase project settings
└── package.json         # Project dependencies
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Firebase CLI installed globally
- Firebase account

### Initial Setup

1. **Clone and navigate to the project:**
   ```bash
   cd Philly2Illy
   ```

2. **Install dependencies:**
   ```bash
   npm install
   cd functions && npm install
   ```

3. **Configure Firebase:**
   - Update `.firebaserc` with your Firebase project ID
   - Update `public/js/firebase-config.js` with your Firebase configuration

4. **Set up environment variables for email (Functions):**
   ```bash
   firebase functions:config:set email.user="your-email@gmail.com" email.pass="your-app-password"
   ```

### Development

1. **Start the development server:**
   ```bash
   npm run serve
   ```
   This will start Firebase emulators for hosting and functions.

2. **Access the website:**
   - Hosting: http://localhost:5002
   - Emulator UI: http://localhost:4400

### Deployment

1. **Deploy to Firebase:**
   ```bash
   npm run deploy
   ```

2. **Deploy only hosting:**
   ```bash
   npm run deploy:hosting
   ```

3. **Deploy only functions:**
   ```bash
   npm run deploy:functions
   ```

## Features

- **Responsive Design**: Mobile-first approach with modern CSS
- **Contact Form**: Integrated with Formspree for reliable email handling
- **Image Gallery**: Dynamic gallery with lightbox functionality
- **Testimonials**: Client testimonials section
- **Paint Splatter Theme**: Authentic brand assets with vibrant color scheme
- **SEO Optimized**: Meta tags and structured data
- **Performance**: Optimized images and caching headers

## Configuration

### Firebase Configuration
Update the Firebase configuration in `public/js/firebase-config.js`:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

### Contact Form Configuration
The contact form uses Formspree for reliable email delivery. The form is already configured to send to the Philly2Illy email address.

To customize the form:
1. Update the form action URL in `public/index.html`
2. Modify the hidden fields for custom subject lines and redirects
3. Add additional form fields as needed

Current Formspree endpoint: `https://formspree.io/f/xwpnkerl`

## Customization

### Colors and Styling
Update CSS custom properties in `public/css/variables.css` to match your brand colors.

### Content
- Update `public/index.html` with your content
- Replace placeholder images in `public/assets/images/`
- Modify testimonials and gallery items in `public/js/main.js`

### Contact Form
Update the business email address in `functions/index.js` to receive contact form submissions.

## Troubleshooting

### npm Permission Issues
If you encounter npm permission errors:
```bash
sudo chown -R $(whoami) ~/.npm
npm cache clean --force
```

### Firebase CLI Issues
Make sure you're logged in:
```bash
firebase login
```

### Port Conflicts
If port 5002 is in use, update the port in `firebase.json`:
```json
{
  "emulators": {
    "hosting": {
      "port": 5003
    }
  }
}
```

## Support

For issues and questions, please refer to the documentation in the `docs/` folder or create an issue in the project repository.

# Ram Aditya - Cybersecurity Portfolio

A modern, fully redesigned portfolio website showcasing cybersecurity skills and projects with a sleek blue-cyan theme.

## Features

- **Navigation**: Fixed header with smooth scrolling navigation
- **Hero Section**: Profile image with glowing effect, typed roles, and call-to-action buttons
- **About Section**: Two-column layout with stats cards and profile image
- **Skills Section**: Circular progress bars with icons and hover effects
- **Projects Section**: Modern card design with tech tags and hover animations
- **Contact Section**: Split layout with contact info and functional form
- **Footer**: Social links and copyright information

## Technologies Used

- HTML5
- CSS3 (with gradients, animations, and keyframes)
- JavaScript (with custom animations and effects)
- AOS (Animate On Scroll) library
- Typed.js library
- Font Awesome icons
- Web3Forms (contact form backend)

## Color Scheme

- **Primary Background**: Deep navy gradients (#0a0a14, #111118, #0d0d1a)
- **Accent**: Bright cyan (#00e5ff) with purple highlights (#7c4dff)
- **Text**: Light gray (#e8e8e8, #b8b8b8)
- **Interactive Elements**: Gradient buttons and glowing effects

## Setup

1. Clone or download the files to your local machine.
2. Open `index.html` in a modern web browser.

## Contact Form

The contact form is fully functional using Web3Forms API. When visitors submit the form, you'll receive an email directly to your inbox. The form includes:
- Name field
- Email field  
- Subject field
- Message field

### Features:
- **AJAX Submission**: No page refresh, smooth user experience
- **Loading States**: Visual feedback during submission
- **Success/Error Messages**: Clear feedback to users
- **Form Validation**: Client-side validation for required fields

### Troubleshooting:
If messages are not being received:
1. **Check Web3Forms Dashboard**: Visit [web3forms.com](https://web3forms.com) and log in to check your submissions
2. **Verify Access Key**: Ensure the access key in the form matches your Web3Forms account. You can get a new key from your dashboard.
3. **Check Email Settings**: Make sure your email is properly configured in Web3Forms
4. **Browser Console**: Check for any JavaScript errors in the browser developer tools
5. **Network Tab**: Verify the form is making the API call successfully
6. **Test the Form**: Try submitting a test message and check if it appears in your Web3Forms submissions

**Important**: The access key `7d9dc3cb-0a45-4b4f-bd3e-2d964eb6f8fd` should be replaced with your own key from Web3Forms for security reasons.

No server setup required - Web3Forms handles all the backend processing.

No server required - this is a static website.

## File Structure

```
portfolio/
├── index.html      # Main HTML file
├── style.css       # Stylesheet
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Customization

- Update personal information in `index.html`
- Modify colors and styles in `style.css`
- Adjust animations and interactions in `script.js`

## Browser Support

Works best in modern browsers that support CSS Grid, Flexbox, and ES6+ JavaScript.

## Troubleshooting

- If animations don't work, ensure JavaScript is enabled in your browser.
- For mobile issues, check responsive styles in `style.css`.
- If fonts look different, ensure 'Courier New' is available on your system.
- The contact form is for display purposes only. To make it functional, integrate with a service like Formspree, Netlify Forms, or a custom backend.
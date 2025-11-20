# Mohamed Tarek Essam - Portfolio Website

## 🚀 Futuristic Black & White Portfolio

A modern, high-tech portfolio website designed with a futuristic aesthetic, featuring smooth animations, neon-like glow effects, and a clean black-and-white color scheme.

## ✨ Features

### Design Elements
- **Futuristic UI**: High-tech, sci-fi inspired design with geometric patterns
- **Black & White Theme**: Minimalist color palette with white neon glow effects
- **Smooth Animations**: Scroll-triggered animations and interactive hover effects
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Typography**: Custom fonts (Orbitron & Space Grotesk) for modern look

### Sections
1. **Hero Section**: Animated introduction with glowing portrait placeholder
2. **About**: Professional summary with animated statistics
3. **Skills Matrix**: Comprehensive skill badges organized by category
4. **Experience**: Timeline-based work history
5. **Education**: Academic background with elegant cards
6. **Certifications**: Holographic certificate cards
7. **Projects**: Placeholder cards for future projects
8. **Contact**: Interactive contact form with social links

### Interactive Features
- Animated navigation with smooth scrolling
- Mobile-responsive hamburger menu
- Typing animation in hero section
- Scroll progress indicator
- Parallax effects on background elements
- Interactive hover effects on all cards
- Form submission handling
- Glitch effects and animations

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Advanced animations and transitions
- **JavaScript (ES6+)**: Interactive functionality
- **Google Fonts**: Orbitron & Space Grotesk

## 📦 File Structure

```
portfolio/
│
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # Interactive functionality
└── README.md          # Documentation
```

## 🚀 Getting Started

### Installation

1. **Clone or download** this repository to your local machine

2. **Open the website**:
   - Simply open `index.html` in your web browser
   - Or use a local development server for better performance

### Using a Local Server (Recommended)

#### Option 1: VS Code Live Server
- Install the "Live Server" extension in VS Code
- Right-click `index.html` and select "Open with Live Server"

#### Option 2: Python Server
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

#### Option 3: Node.js Server
```bash
# Install http-server globally
npm install -g http-server

# Run server
http-server

# Then open: http://localhost:8080
```

## 🎨 Customization Guide

### Updating Personal Information

#### 1. Contact Information
Edit the contact section in `index.html`:
```html
<a href="mailto:YOUR_EMAIL@gmail.com" class="contact-link">
<a href="https://www.linkedin.com/in/YOUR_LINKEDIN" target="_blank">
<a href="https://github.com/YOUR_GITHUB" target="_blank">
```

#### 2. Hero Section
Update your name, title, and location in `index.html`:
```html
<h1 class="hero-title">
    <span class="title-line">Your First Name</span>
    <span class="title-line">Your Last Name</span>
</h1>
```

#### 3. Profile Photo
Replace the placeholder with your photo:
- Add your photo to the project folder (e.g., `profile.jpg`)
- In `index.html`, replace the portrait placeholder:
```html
<div class="portrait-placeholder">
    <img src="profile.jpg" alt="Your Name">
</div>
```
- Add this CSS to `styles.css`:
```css
.portrait-placeholder img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
}
```

### Adding Projects

Replace the placeholder project cards in `index.html`:

```html
<div class="project-card">
    <div class="project-image">
        <img src="project-image.jpg" alt="Project Name">
    </div>
    <div class="project-content">
        <h3 class="project-title">YOUR PROJECT NAME</h3>
        <p class="project-description">Project description goes here...</p>
        <div class="project-tech">
            <span class="tech-tag">Python</span>
            <span class="tech-tag">TensorFlow</span>
            <span class="tech-tag">Flask</span>
        </div>
    </div>
</div>
```

### Customizing Colors

While the design is black-and-white by default, you can adjust glow intensity in `styles.css`:

```css
:root {
    --color-glow: rgba(255, 255, 255, 0.3); /* Adjust opacity for glow intensity */
}
```

### Adding CV Download

1. Add your CV file to the project folder (e.g., `Mohamed_Tarek_CV.pdf`)
2. Update the download button in `index.html`:
```html
<a href="Mohamed_Tarek_CV.pdf" class="btn btn-secondary" download>
    <span>DOWNLOAD CV</span>
    ...
</a>
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🎯 Performance Tips

1. **Optimize Images**: Compress images before adding them
2. **Lazy Loading**: Consider adding lazy loading for images
3. **Minify Files**: Minify CSS and JS for production
4. **CDN Fonts**: Fonts are loaded from Google Fonts CDN

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📄 Form Functionality

The contact form currently logs data to the console. To make it functional:

1. **Use a Form Service** (Formspree, EmailJS, etc.):
```html
<form class="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

2. **Or add backend integration** with your preferred server-side technology

## 🎨 Font Licenses

- **Orbitron**: SIL Open Font License
- **Space Grotesk**: SIL Open Font License

Both fonts are free for personal and commercial use.

## 📈 Future Enhancements

Potential additions:
- Dark mode toggle
- Blog section
- Animated statistics counter
- More interactive 3D effects
- Project filtering system
- Testimonials section

## 🤝 Credits

**Designed & Developed by**: Mohamed Tarek Essam  
**Year**: 2024  
**Theme**: Futuristic Black & White Portfolio

## 📞 Support

For questions or issues:
- Email: mohamed1.essam4@gmail.com
- LinkedIn: [Mohamed Tarek Essam](https://www.linkedin.com/in/mohamed-tarek-essam-b89352282)
- GitHub: [Mido-77](https://github.com/Mido-77)

---

**Built with** ⚡ **&** 🤖 **for the future of AI/ML**


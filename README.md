# AETHERA WORKS AND INNOVATIONS

Welcome to the official repository for the **Aethera Works and Innovations** startup website. This project showcases a next-generation, 3D-enabled digital experience designed to reflect the cutting-edge nature of the company.

## 🚀 Vision
Aethera is pioneering the future through artificial intelligence, full-stack development, and digital innovation. This website is built to provide a premium, immersive experience for clients and partners.

## ✨ Key Features
- **3D Animated Background**: Powered by `Three.js`, featuring floating geometric wireframes and interactive parallax effects.
- **Custom Cursor**: A smooth, magnetic cursor system that reacts to interactive elements.
- **Interactive Portfolio**: Showcased projects with high-quality 3D visualizations and hover-driven transitions.
- **IndexedDB Contact form**: A fully functional contact form that saves data locally on your device storage without needing a backend server.
- **Glassmorphism UI**: Modern "frosted glass" aesthetic using backdrop filters and subtle gradients.
- **Responsive Design**: Optimized for everything from ultra-wide monitors to mobile devices.

## 🛠️ Technology Stack
- **HTML5**: Semantic structure for SEO and accessibility.
- **CSS3**: Vanilla CSS with custom properties for a robust design system.
- **JavaScript**: Modern ES6+ for animations and interactivity.
- **Three.js**: Used for the 3D scene rendering.
- **GSAP**: GSAP and ScrollTrigger for smooth, high-performance scroll animations.

## 📂 Project Structure
- `index.html`: Main entry point and page structure.
- `style.css`: The entire design system, layouts, and component styles.
- `app.js`: Application logic including 3D scenes, custom cursor, and scroll logic.
- `db.js`: Database module for local storage of contact messages.
- `logo.png`: Restored 3D company brand asset.
- `port*.png`: High-end project visualizations for the portfolio.

## 🏁 Quick Start Commands

If you have Python installed, you can start a local development server with a single command for a better experience:

```powershell
# Navigate to the project folder and start a server
python -m http.server 5500
```
Then visit: `http://localhost:5500`

Alternatively, directly open the file from your terminal:
```powershell
Start-Process "index.html"
```

## 🏁 How to Access the Website
Running the website is extremely simple and requires no server-side installation:

1.  **Extract/Locate Files**: Ensure all files mentioned in the structure above are in the same folder.
2.  **Open in Browser**:
    - Right-click `index.html` and select **"Open with"** -> choose your preferred browser (Chrome, Edge, or Firefox).
    - Or, simply drag the `index.html` file into an open browser window.
3.  **Interaction**:
    - Move your mouse to see the 3D objects React to your movement.
    - Scroll down to trigger the reveal animations for services and team members.
    - Test the contact form; after submission, your data is securely stored in your browser's persistent storage.

## 💡 Developer Notes
- **Local Database**: You can view the saved contact messages by opening your browser's DevTools (F12) -> **Application** tab -> **IndexedDB** -> **AetheraDB**.
- **Performance**: The site is optimized for performance, but for the smoothest experience, ensure that **Hardware Acceleration** is enabled in your browser settings.

---
*Built with ❤️ for Aethera Works and Innovations.*

# Noir Studio – Creative Digital Agency Website

A modern, responsive creative agency homepage built using **Next.js 16, React.js, JavaScript, and CSS3**. Noir Studio showcases a professional digital agency experience with elegant UI design, interactive elements, smooth animations, and responsive layouts.

## 🌐 Live Demo

**Live Website:** https://noir-studio-beta.vercel.app/

**GitHub Repository:** https://github.com/harish12366/noir-studio

---

## 📌 Project Overview

Noir Studio is a modern creative agency website developed as part of a Next.js Developer Internship task.

The objective of this project is to create a professional agency homepage that presents services, showcases creative projects, and allows visitors to contact the agency through an interactive contact form.

The website focuses on clean UI design, component reusability, responsiveness, and maintainable code structure.

---

## ✨ Features

### 1. Hero Section
- Agency branding and introduction.
- Attractive headline and tagline.
- Call-to-action buttons.
- Modern visual design and background elements.

### 2. Services Section
- Displays the agency's core services.
- Service cards with icons and descriptions.
- Clean and organized card layout.
- Interactive hover effects.

### 3. Portfolio Section
- Grid-based project showcase.
- Project thumbnails and titles.
- Modern project presentation.
- Responsive portfolio layout.

### 4. Contact Section
- Name input field.
- Email input field.
- Message textarea.
- Required-field validation.
- Interactive submit button.
- Custom success popup after form submission.
- Popup can be closed using the close button, Okay button, or clicking outside.

**Note:** The contact form currently demonstrates frontend validation and a success message. It is not connected to an email service or backend.

### 5. Additional Features
- Responsive navigation.
- Mobile-friendly layouts.
- Custom animations and transitions.
- Reusable React components.
- Custom 404 page for invalid routes.
- SEO metadata and sitemap/robots configuration.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16.4.6 | React framework and App Router |
| React.js | Component-based UI development |
| JavaScript | Application logic |
| JSX | Component structure |
| CSS3 | Styling, animations, and responsiveness |
| Lucide React | Icon library |
| Tailwind CSS | CSS framework included in the project setup |
| Turbopack | Next.js build tooling |
| Vercel | Deployment and hosting |

---

## 📂 Project Structure

The project follows a component-based structure using the Next.js App Router.

```text
noir-studio/
│
├── app/
│   ├── layout.js
│   ├── page.js
│   ├── globals.css
│   ├── not-found.js
│   ├── robots.txt/
│   └── sitemap.xml/
│
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Services.jsx
│   ├── Portfolio.jsx
│   ├── Contact.jsx
│   ├── About.jsx
│   └── Footer.jsx
│
├── public/
│   └── images and other static assets
│
├── package.json
├── package-lock.json
├── next.config.mjs
└── README.md
```

*Note: The structure above illustrates the main project organization. Adjust component names and file locations to match the actual repository.*

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js (LTS version recommended)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/harish12366/noir-studio.git
```

### 2. Navigate to the Project Directory

```bash
cd noir-studio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Visit:

```text
http://localhost:3000
```

The development server will automatically refresh when you make changes to the source files.

---

## 🏗️ Production Build

To generate an optimized production build, run:

```bash
npm run build
```

To run the production build locally:

```bash
npm run start
```

---

## 📱 Responsive Design

The website is designed to provide a consistent experience across different screen sizes:

- Desktop computers
- Laptops
- Tablets
- Mobile devices

Responsive layouts and CSS media queries are used to adapt the interface to different screen widths.

---

## 🚀 Deployment

The project is deployed using **Vercel**.

### Deployment Steps

1. Push the project source code to GitHub.
2. Sign in to Vercel using GitHub.
3. Import the Noir Studio repository.
4. Allow Vercel to detect the Next.js framework.
5. Click Deploy.
6. Access the live website through the generated Vercel URL.

Vercel can automatically deploy future changes whenever updates are pushed to the connected GitHub repository.

---

## 🎯 Project Objectives

This project demonstrates practical implementation of:

- Next.js App Router fundamentals.
- React functional components.
- Component-based architecture.
- Responsive web design.
- CSS styling and animations.
- Form handling and basic validation.
- UI/UX design principles.
- Production build and deployment workflow.

---

## 🔮 Future Improvements

Possible enhancements for future versions:

- Backend integration for contact form submissions.
- Email notifications for contact requests.
- Dark mode functionality.
- Additional portfolio filtering.
- Improved image optimization.
- Advanced animations and interactions.

---

## 👨‍💻 Developer

**Harish Ragavendar**

GitHub: https://github.com/harish12366

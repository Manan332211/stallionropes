# Stallion Ropes

Stallion Ropes is a modern, responsive React-based web application showcasing a comprehensive range of premium industrial-grade ropes, nets, twines, and yarns. The project serves as an interactive product catalog and contact platform for Stallion Ropes' manufacturing operations.

All rights reserve to @[stallionropes](https://stallionropes.com/)
please contact mananmakwana8600@gmail.com for any use of this code otherwise legal action will be taken against you.

## 🚀 Features

- **Dynamic Product Showcases:** Interactive sections displaying details for ropes, nets, twines, yarns, and custom braided items.
- **Responsive Layout:** Built with a mobile-first approach using React Bootstrap and custom vanilla CSS styling.
- **Interactive Carousel & Image Galleries:** Engaging visual presentation of products and company facilities.
- **Stat Counters:** Smooth animated number counters tracking key business achievements using `react-countup`.
- **Fully Validated Inquiry Form:** A robust contact/inquiry form utilizing Formik and Yup for validation, coupled with `react-toastify` for feedback notifications.
- **SEO Ready:** Page titles and meta tags managed dynamically with `react-helmet-async`.
- **Client-Side Routing:** Fast, seamless navigation across routes (Home, Products) via `react-router-dom`.

---

## 🛠️ Technology Stack

- **Frontend Core:** React.js (v18)
- **Styling & UI:** React Bootstrap & Bootstrap 5 (CSS)
- **Routing:** React Router DOM (v6)
- **Forms & Validation:** Formik & Yup
- **Animations:** React CountUp & React Intersection Observer (for scroll-triggered counters)
- **Notifications:** React Toastify
- **HTTP Client:** Axios (configured for form submissions and API integrations)
- **SEO/Metadata:** React Helmet Async
- **Build System:** React Scripts (Create React App workflow)

---

## 📂 Project Structure

```text
stallion-ropes/
├── public/                 # Static assets, images, icons, and index.html
│   ├── caresouls/          # Carousel images
│   ├── choose-us/          # Icons/images for the "Why Choose Us" section
│   ├── contact-us/         # Images for the contact page
│   ├── footer/             # SVG icons and logos for the footer
│   ├── nets/               # Net product category images
│   ├── twines/             # Twine product category images
│   ├── yarn/               # Yarn product category images
│   └── favicon.ico & manifest.json
├── src/                    # Source files
│   ├── components/         # Reusable React components
│   │   ├── Caresouls.jsx        # Landing page carousel
│   │   ├── ChooseUs.jsx         # "Why Choose Us" section
│   │   ├── ContactUs.jsx        # Inquiry and contact form with validation
│   │   ├── Counter.jsx          # Achievements counter
│   │   ├── Footer.jsx           # Footer layout with contact links
│   │   ├── IndustryFocus.jsx    # Targeted industry focus areas
│   │   ├── Navbar.jsx           # Site navigation header
│   │   ├── Nets.jsx             # Nets product list
│   │   ├── ProductsDetails.jsx  # Generic product detail layout
│   │   ├── RopeCaresouls.jsx    # Dedicated rope display slider
│   │   ├── Service.jsx          # Core services section
│   │   ├── Twine.jsx            # Twines product category layout
│   │   └── Yarn.jsx             # Yarns product category layout
│   ├── pages/              # Page views
│   │   ├── Home.jsx             # Main homepage aggregator
│   │   └── Products.jsx         # Products index and navigation page
│   ├── App.css             # Main App layout styles
│   ├── App.js              # Application router and entry layout
│   ├── index.css           # Global custom stylesheet
│   └── index.js            # Main React mounting point and context providers
├── package.json            # NPM dependencies and scripts
└── README.md               # Project documentation
```

---

## 🏁 Getting Started

Follow these steps to set up and run the Stallion Ropes project locally.

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** (v16.0.0 or higher recommended)
- **npm** (v8.0.0 or higher)

### Installation

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/Manan332211/stallionropes.git
   cd stallionropes
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

### Running the Project Locally

To run the application in development mode:
```bash
npm start
```
This runs the app on [http://localhost:3000](http://localhost:3000) in your default web browser. The page will reload automatically if you make edits to the source code.

### Building for Production

To create an optimized production build of the project:
```bash
npm run build
```
This builds the app for production to the `build` folder. It correctly bundles React in production mode and optimizes the build for the best performance. The build is minified and the filenames include the hashes.

Your app is ready to be deployed!

---

## 📜 Available NPM Scripts

In the project directory, you can run:

- `npm start` - Runs the app in development mode.
- `npm run build` - Builds the app for production in the `build` folder.
- `npm test` - Launches the test runner in interactive watch mode.
- `npm run eject` - **Note: this is a one-way operation.** Ejects out of the `react-scripts` tooling configuration.

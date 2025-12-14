// // import logo from './logo.svg';
// // import './App.css';

// // function App() {
// //   return (
// //     <div className="App">
// //       <header className="App-header">
// //         <img src={logo} className="App-logo" alt="logo" />
// //         <p>
// //           Edit <code>src/App.js</code> and save to reload.
// //         </p>
// //         <a
// //           className="App-link"
// //           href="https://reactjs.org"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //         >
// //           Learn React
// //         </a>
// //       </header>
// //     </div>
// //   );
// // }

// // export default App;



// import { Header } from './components/Header';
// import { Hero } from './components/Hero';
// import { Services } from './components/Services';
// import { ProjectGallery } from './components/ProjectGallery';
// import { About } from './components/About';
// import { Testimonials } from './components/Testimonials';
// import { Contact } from './components/Contact';
// import { Footer } from './components/Footer';
// import { Toaster } from './components/ui/sonner';
// import { ThemeProvider } from 'next-themes';

// function App() {
//   return (
//     <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
//       <div className="min-h-screen bg-background">
//         <Header />
//         <main>
//           <Hero />
//           <Services />
//           <ProjectGallery />
//           <About />
//           <Testimonials />
//           <Contact />
//         </main>
//         <Footer />
//         <Toaster />
//       </div>
//     </ThemeProvider>
//   );
// }

// export default App;





// --- tetst
// 


import React from "react";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <About />
      <Testimonials />
      <Contact />

      <WhatsAppFloat />   {/* 👈 sticky button */}

      <Footer />
    </>
  );
}


/* ---------------- WHATSAPP FLOAT BUTTON ---------------- */

const WhatsAppFloat = () => (
  <a
    href="https://wa.me/917995587687?text=Hello%20Aleem,%20I%20am%20interested%20in%20your%20interior%20and%20painting%20services"
    className="whatsapp-float"
    target="_blank"
    rel="noreferrer"
  >
    💬
  </a>
);


/* ---------------- NAVBAR ---------------- */
const Navbar = () => (
  <nav className="navbar">
    <h2>Qadwah Painting Works</h2>
    <ul>
      <li><a href="#services">Services</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
);

/* ---------------- HERO ---------------- */
/* ---------------- HERO ---------------- */
const Hero = () => (
  <section className="hero">
    
    {/* Profile / Brand Image */}
    <img
      // src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea"   // replace with your image
      src="/Images/aleem_pic.jpg"
      alt="Aleem Portfolio"
      className="hero-image"
    />

    {/* Purple Title */}
    <h1 className="hero-title">
      Welcome to <span>Aleem Portfolio</span>
    </h1>

    <p className="hero-subtitle">
      Painting & Interior Design Services
    </p>

   <a
  href="https://wa.me/917995587687?text=Hello%20Aleem,%20I%20am%20interested%20in%20your%20interior%20and%20painting%20services"
  target="_blank"
  rel="noreferrer"
  className="hero-btn"
>
  Chat on WhatsApp
</a>

  </section>
);

/* ---------------- SERVICES ---------------- */
const Services = () => (
  <section id="services" className="section">
    <h2>Our Services</h2>
    <div className="grid">
      <div className="card">
        <h3>Painting Services</h3>
        <p>
          Interior & exterior painting, texture finishes, waterproofing,
          premium color consultation, and long-lasting coatings.
        </p>
      </div>
      <div className="card">
        <h3>Interior Design</h3>
        <p>
          Modular kitchens, wardrobes, living room designs, false ceilings,
          lighting plans, and full home interiors.
        </p>
      </div>
    </div>
  </section>
);

/* ---------------- PROJECTS ---------------- */
const Projects = () => (
  <section id="projects" className="section light">
    <h2>Our Projects</h2>

    <div className="projects-grid">
      <div className="project-card">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
          alt="Luxury Apartment Painting"
        />
        <p>Luxury Apartment Painting</p>
      </div>

      <div className="project-card">
        <img
          src="https://images.unsplash.com/photo-1615874959474-d609969a20ed"
          alt="Modern Living Room Interior"
        />
        <p>Modern Living Room Interior</p>
      </div>

      <div className="project-card">
        <img
          src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea"
          alt="Villa Exterior Painting"
        />
        <p>Villa Exterior Painting</p>
      </div>

      <div className="project-card">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
          alt="Modular Kitchen Design"
        />
        <p>Modular Kitchen Design</p>
      </div>
    </div>
  </section>
);


/* ---------------- ABOUT ---------------- */
const About = () => (
  <section id="about" className="section">
    <h2>About Us</h2>
    <p>
      We are a professional painting and interior design company delivering
      high-quality craftsmanship with attention to detail. Our team combines
      creativity, technical expertise, and premium materials to bring your
      dream spaces to life.
    </p>
  </section>
);

/* ---------------- TESTIMONIALS ---------------- */
const Testimonials = () => (
  <section className="section light">
    <h2>What Our Clients Say</h2>
    <div className="grid">
      <div className="card">
        ⭐⭐⭐⭐⭐
        <p>Excellent painting quality and very professional team.</p>
        <strong>- Rahul Sharma</strong>
      </div>
      <div className="card">
        ⭐⭐⭐⭐⭐
        <p>Our home interiors look stunning. Highly recommended!</p>
        <strong>- Azeem Khan </strong>
      </div>
    </div>
  </section>
);

/* ---------------- CONTACT ---------------- */
const Contact = () => {

  const handleWhatsApp = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;
    const service = e.target.service.value;
    const message = e.target.message.value;

    const text = `
Name: ${name}
Email: ${email}
Phone: ${phone}
Service: ${service}
Message: ${message}
    `;

    const whatsappURL = `https://wa.me/+918309727169?text=${encodeURIComponent(text)}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <section id="contact" className="section">
      <h2>Contact Us</h2>

      <form className="contact-form" onSubmit={handleWhatsApp}>
        <input name="name" type="text" placeholder="Name" required />
        <input name="email" type="email" placeholder="Email"  />
        <input name="phone" type="tel" placeholder="Phone" required />
        <select name="service">
          <option>Painting Service</option>
          <option>Interior Design</option>
        </select>
        <textarea name="message" placeholder="Project Description"></textarea>
        <button type="submit">Send via WhatsApp</button>
      </form>
    </section>
  );
};


/* ---------------- FOOTER ---------------- */
const Footer = () => (
  <footer className="footer">
    <p>© 2025 Qadwah Painting Works. All rights reserved.</p>
    <p className="footer-dev">
      Developed by <strong>Musaif</strong>
    </p>
  </footer>
);


export default App;

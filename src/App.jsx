import React from "react";
import ContactForm from "./components/ContactForm";

export default function App() {
  return (
    <div className="app">
      <header className="hero">
        <div className="hero-inner">
          <h1>Contact Us</h1>
          <p>Fill the form below and get in touch with us!</p>
        </div>
      </header>

      <main className="container">
        <ContactForm />
      </main>

      <footer className="footer">
        <small>Vernan Labs - Frontend Intern Test</small>
      </footer>
    </div>
  );
}

import React from 'react';
import { createRoot } from 'react-dom/client';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import './style.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <h1>Hello, React!</h1>
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);

import React from 'react';
import { createRoot } from 'react-dom/client';
import Header from './Header.jsx';
import './style.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <h1>Hello, React!</h1>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);

import { useEffect } from 'react';

import { createRoot } from 'react-dom/client';

import About from './about';
import Contact from './contact';
import Home from './home';

import './index.scss';

// The browser looks for a link's #section before React has drawn it, so
// a link straight to one would land at the top. Go there once it's drawn.
const scrollToHash = () => {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
};

const App = () => {
  useEffect(scrollToHash, []);

  return (
    <main>
      <Home />
      <About />
      <Contact />
    </main>
  );
};

const index = document.getElementById('index');
if (index) {
  const root = createRoot(index);
  root.render(<App />);
}

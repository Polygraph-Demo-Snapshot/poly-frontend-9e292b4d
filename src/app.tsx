import './styles.css';
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import { getTitle } from './lib/data-access-products';

export function App() {
  // Fallback until the API responds (or if it is unavailable).
  const [title, setTitle] = useState('PolyShopping');

  useEffect(() => {
    getTitle()
      .then((fetchedTitle) => {
        setTitle(fetchedTitle);
        document.title = fetchedTitle;
      })
      .catch(() => {
        // Keep the fallback title on failure.
      });
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar title={title} />
        <main className="grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
          </Routes>
        </main>
        <Footer title={title} />
      </div>
    </Router>
  );
}

export default App;

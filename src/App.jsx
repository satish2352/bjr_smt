import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Organization from './pages/Organization';
import Schemes from './pages/Schemes';
import Rates from './pages/Rates';
import Gallery from './pages/Gallery';
import Tokens from './pages/Tokens';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="organization" element={<Organization />} />
        <Route path="schemes" element={<Schemes />} />
        <Route path="rates" element={<Rates />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="tokens" element={<Tokens />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ProbeProvider } from './context/ProbeContext';
import Welcome from './pages/Welcome';
import StoryMap from './pages/StoryMap';
import Passport from './pages/chapters/Passport';
import Spark from './pages/chapters/Spark';
import Wishlist from './pages/chapters/Wishlist';
import Funnel from './pages/chapters/Funnel';
import Trust from './pages/chapters/Trust';
import Money from './pages/chapters/Money';
import Rollercoaster from './pages/chapters/Rollercoaster';
import Scales from './pages/chapters/Scales';
import WandChapter from './pages/chapters/WandChapter';
import Complete from './pages/Complete';
import Researcher from './pages/Researcher';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Welcome />} />
        <Route path="/map" element={<StoryMap />} />
        <Route path="/chapter/0" element={<Passport />} />
        <Route path="/chapter/1" element={<Spark />} />
        <Route path="/chapter/2" element={<Wishlist />} />
        <Route path="/chapter/3" element={<Funnel />} />
        <Route path="/chapter/4" element={<Trust />} />
        <Route path="/chapter/5" element={<Money />} />
        <Route path="/chapter/6" element={<Rollercoaster />} />
        <Route path="/chapter/7" element={<Scales />} />
        <Route path="/chapter/8" element={<WandChapter />} />
        <Route path="/complete" element={<Complete />} />
        <Route path="/researcher" element={<Researcher />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ProbeProvider>
      <HashRouter>
        <AnimatedRoutes />
      </HashRouter>
    </ProbeProvider>
  );
}

import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ProbeProvider } from './context/ProbeContext';
import Welcome from './pages/Welcome';
import Journey from './pages/Journey';
import Detective from './pages/Detective';
import Priorities from './pages/Priorities';
import Reality from './pages/Reality';
import Day from './pages/Day';
import Wand from './pages/Wand';
import Complete from './pages/Complete';
import Researcher from './pages/Researcher';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Welcome />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/detective" element={<Detective />} />
        <Route path="/priorities" element={<Priorities />} />
        <Route path="/reality" element={<Reality />} />
        <Route path="/day" element={<Day />} />
        <Route path="/wand" element={<Wand />} />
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

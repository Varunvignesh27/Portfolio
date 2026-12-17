import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import About from './components/About';
import SkillsAndTools from './components/SkillsAndTools';
import Projects from './components/Projects';
import Education from './components/Education';
import Footer from './components/Footer';
import Loader from './components/Loader';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && <Loader onLoaded={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="font-sans antialiased bg-[#ECF0F1] text-[#2C3E50]"
        >
          <Header />
          <main>
            <About />
            <SkillsAndTools />
            <Education />
            <Projects />
          </main>
          <Footer />
        </motion.div>
      )}

      <Analytics />
    </>
  );
}

export default App;

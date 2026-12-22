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
import PixelSnow from './components/PixelSnow';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const now = new Date();
  const isDecemberSecondHalf =
    now.getMonth() === 11 && now.getDate() >= 15 && now.getDate() <= 31;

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
          {isDecemberSecondHalf && (
            <div className="fixed inset-0 z-[60] pointer-events-none">
              <PixelSnow
                color="#ffffff"
                variant="round"
                density={0.3}
                speed={2.5}
                wind={2}
                flakeSize={1}
                pixelSize={1}
                glow={1.15}
                mouseInteraction={false}
                sway={0.45}
                twinkle={0.3}
                depth={0}
                brightness={0.75}
              />
            </div>
          )}
        </motion.div>
      )}

      <Analytics />
    </>
  );
}

export default App;

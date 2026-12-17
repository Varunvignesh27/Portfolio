import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuGithub, LuExternalLink, LuFolder, LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu';
import { projects } from '../data/projects';

const Projects = () => {
  const scrollRef = useRef(null);
  const exactScroll = useRef(0);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [selectedProject, setSelectedProject] = useState(null);
  const timeoutRef = useRef(null);
  const loopProjects = [...projects, ...projects];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      // Convert vertical mouse wheel to horizontal scroll while hovering
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
        exactScroll.current = el.scrollLeft;
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    if (isPaused || selectedProject) return;

    const intervalId = setInterval(() => {
      if (scrollRef.current) {
        // Sync exactScroll with native manual scroll if user swiped
        if (Math.abs(scrollRef.current.scrollLeft - exactScroll.current) > 2) {
          exactScroll.current = scrollRef.current.scrollLeft;
        }

        exactScroll.current += speed;
        
        const { scrollWidth } = scrollRef.current;
        // Seamlessly loop back by half the total width
        if (exactScroll.current >= scrollWidth / 2) {
          exactScroll.current -= scrollWidth / 2;
        }
        scrollRef.current.scrollLeft = exactScroll.current;
      }
    }, 15); // Consistent speed across all refresh rates

    return () => clearInterval(intervalId);
  }, [isPaused, speed, selectedProject]);

  const manualScroll = (direction) => {
    if (scrollRef.current) {
      setIsPaused(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 1.5 : scrollLeft + clientWidth / 1.5;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });

      // Resume auto-scroll after the smooth animation finishes
      timeoutRef.current = setTimeout(() => {
        setIsPaused(false);
      }, 800);
    }
  };

  return (
    <section id="projects" className="py-20 bg-white relative">
      <div className="container mx-auto px-6 md:px-12 mb-12 flex justify-between items-end">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#2C3E50] mb-4">Featured Projects</h2>
          <div className="w-16 h-1 bg-[#34495E] rounded-full"></div>
        </motion.div>
        
        {/* Navigation Arrows */}
        <div className="hidden md:flex gap-4">
          <button 
            onClick={() => manualScroll('left')}
            className="p-3 rounded-full bg-stone-100 text-[#2C3E50] hover:bg-[#34495E] hover:text-white transition-all shadow-sm"
          >
            <LuChevronLeft size={24} />
          </button>
          <button 
            onClick={() => manualScroll('right')}
            className="p-3 rounded-full bg-stone-100 text-[#2C3E50] hover:bg-[#34495E] hover:text-white transition-all shadow-sm"
          >
            <LuChevronRight size={24} />
          </button>
        </div>
      </div>

      <div className="relative w-full">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-8 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-8 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div 
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="flex gap-8 px-8 md:px-32 overflow-x-auto pb-8 hide-scrollbar [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {loopProjects.map((project, index) => (
            <div 
              key={index}
              onClick={() => setSelectedProject(project)}
              className="w-80 md:w-[480px] min-h-[320px] shrink-0 bg-white rounded-3xl p-8 flex flex-col justify-between shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-stone-100 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#2C3E50] font-bold text-2xl">{project.title}</h3>
                  <LuFolder className="text-[#34495E]/50" size={24} />
                </div>
                
                <p className="text-[#7F8C8D] text-base md:text-lg leading-relaxed mb-8 line-clamp-4">
                  {project.description}
                </p>
              </div>
              
              <div className="flex items-end justify-between mt-auto pt-6 border-t border-stone-100">
                <div className="flex-1 pr-4 min-w-0">
                  <p className="text-[#34495E] font-medium text-xs md:text-sm line-clamp-2">
                    {project.techStack.join(' • ')}
                  </p>
                  {project.techStack.length > 5 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="text-xs font-semibold text-[#34495E]/80 hover:text-[#2C3E50] hover:underline mt-1 inline-block"
                    >
                      + more
                    </button>
                  )}
                </div>
                
                <div className="flex gap-2 shrink-0">
                  {project.githubLink && project.githubLink !== "" && project.githubLink !== "#" && (
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center bg-stone-50 text-[#34495E] hover:bg-[#34495E] hover:text-white transition-all hover:scale-110 shadow-sm">
                      <LuGithub size={18} />
                    </a>
                  )}
                  {project.livelink && project.livelink !== "" && project.livelink !== "#" && (
                    <a href={project.livelink} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center bg-stone-50 text-[#34495E] hover:bg-[#34495E] hover:text-white transition-all hover:scale-110 shadow-sm">
                      <LuExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Details Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 md:p-10 shadow-2xl border border-stone-100 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-6 right-6 p-2 rounded-full bg-stone-100 text-[#2C3E50] hover:bg-[#34495E] hover:text-white transition-colors"
              >
                <LuX size={20} />
              </button>

              <div className="flex items-center gap-3 mb-4 pr-10">
                <LuFolder className="text-[#34495E]" size={26} />
                <h3 className="text-2xl md:text-3xl font-bold text-[#2C3E50]">
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-[#7F8C8D] text-base md:text-lg leading-relaxed mb-8">
                {selectedProject.description}
              </p>

              <div className="mb-8">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#34495E]/70 mb-3">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-full bg-[#ECF0F1] text-[#2C3E50] text-xs md:text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-6 border-t border-stone-100">
                {selectedProject.githubLink && selectedProject.githubLink !== "" && selectedProject.githubLink !== "#" && (
                  <a
                    href={selectedProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2C3E50] text-white text-sm font-medium hover:bg-[#34495E] transition-colors"
                  >
                    <LuGithub size={18} />
                    <span>View Code</span>
                  </a>
                )}
                {selectedProject.livelink && selectedProject.livelink !== "" && selectedProject.livelink !== "#" && (
                  <a
                    href={selectedProject.livelink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-200 bg-stone-50 text-[#2C3E50] text-sm font-medium hover:bg-[#34495E] hover:text-white transition-colors"
                  >
                    <LuExternalLink size={18} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories, coreSkillCategories } from '../data/skills';

const SkillsAndTools = () => {
  const [activeTab, setActiveTab] = useState('tools');
  const currentGroups = activeTab === 'tools' ? skillCategories : coreSkillCategories;

  return (
    <section id="skills" className="py-20 bg-[#ECF0F1]">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#2C3E50] mb-4">Skills & Tools</h2>
          <div className="w-16 h-1 bg-[#34495E] mx-auto rounded-full mb-8"></div>
          <p className="text-[#7F8C8D] max-w-2xl mx-auto mb-8">
            The tools and technologies I use to build fast, scalable web applications.
          </p>

          {/* Toggle */}
          <div className="inline-flex p-1.5 rounded-full bg-white shadow-sm border border-stone-200">
            <button
              type="button"
              onClick={() => setActiveTab('tools')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                activeTab === 'tools'
                  ? 'bg-[#2C3E50] text-white shadow-sm'
                  : 'text-[#7F8C8D] hover:text-[#2C3E50]'
              }`}
            >
              Tools & Tech
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('skills')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                activeTab === 'skills'
                  ? 'bg-[#2C3E50] text-white shadow-sm'
                  : 'text-[#7F8C8D] hover:text-[#2C3E50]'
              }`}
            >
              Skills
            </button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {currentGroups.map((group) => (
              <div
                key={group.title}
                className="bg-white rounded-3xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-stone-100 hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <h3 className="text-xl font-bold text-[#2C3E50] mb-2">
                  {group.title}
                </h3>
                <p className="text-[#7F8C8D] text-sm mb-6">{group.description}</p>

                <div className="flex flex-col gap-2.5">
                  {group.items.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <div
                        key={item.name}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#ECF0F1]/70 border border-stone-100 text-[#2C3E50] hover:bg-[#34495E] hover:text-white transition-colors group"
                      >
                        {IconComponent && (
                          <IconComponent className="text-lg shrink-0 text-[#7F8C8D] group-hover:text-white transition-colors" />
                        )}
                        <span className="text-sm font-medium">{item.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SkillsAndTools;

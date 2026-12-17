import { motion } from 'framer-motion';
import { LuGraduationCap, LuCalendar } from 'react-icons/lu';
import { education } from '../data/education';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-[#ECF0F1]">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#2C3E50] mb-4">Education</h2>
          <div className="w-16 h-1 bg-[#34495E] mx-auto rounded-full mb-8"></div>
          <p className="text-[#7F8C8D] max-w-2xl mx-auto">
            My academic journey and the foundation behind my engineering skills.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#34495E]/20 md:-translate-x-1/2" />

          <div className="space-y-10">
            {education.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-start md:items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#2C3E50] text-white flex items-center justify-center shadow-md ring-4 ring-[#ECF0F1] z-10">
                    <LuGraduationCap size={18} />
                  </div>

                  {/* Card */}
                  <div
                    className={`ml-14 md:ml-0 md:w-[calc(50%-2.5rem)] ${
                      isEven ? 'md:mr-auto md:pr-2' : 'md:ml-auto md:pl-2'
                    }`}
                  >
                    <div className="bg-white rounded-3xl p-6 md:p-7 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-stone-100 hover:shadow-xl transition-all duration-300">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#ECF0F1] text-[#34495E]">
                          <LuCalendar size={13} />
                          {item.period}
                        </span>
                        {item.score && (
                          <span className="text-xs font-semibold text-[#2C3E50] bg-stone-100 px-3 py-1 rounded-full">
                            {item.score}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg md:text-xl font-bold text-[#2C3E50] mb-1">
                        {item.degree}
                      </h3>
                      <p className="text-sm font-medium text-[#34495E]/80 mb-3">
                        {item.institution}
                      </p>
                      <p className="text-sm text-[#7F8C8D] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

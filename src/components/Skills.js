import React, { useState, useEffect, useRef } from 'react';
import { Code2, Database, Container, Workflow, Globe, Server } from 'lucide-react';
import { mockSkills } from '../data/mock';

const Skills = () => {
  const [visibleSkills, setVisibleSkills] = useState(new Set());
  const skillsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillId = entry.target.dataset.skillId;
            setVisibleSkills(prev => new Set([...prev, skillId]));
          }
        });
      },
      { threshold: 0.1 }
    );

    const skillElements = skillsRef.current?.querySelectorAll('[data-skill-id]');
    skillElements?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const categoryIcons = {
    frontend: Globe,
    backend: Server,
    database: Database,
    devops: Container,
    automation: Workflow,
    tools: Code2
  };

  return (
    <section id="skills" className="py-24 px-6 bg-transparent relative" ref={skillsRef}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold mb-6 text-white">
            Technical <span className="bg-gradient-to-r from-purple-400 via-orange-400 to-blue-500 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="font-inter text-xl text-zinc-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockSkills.map((category) => {
            const IconComponent = categoryIcons[category.category] || Code2;

            return (
              <div
                key={category.category}
                data-skill-id={category.category}
                className="group bg-white/5 backdrop-blur-md rounded-xl border border-white/10 p-6 hover:border-purple-500/50 hover:bg-white/10 transition-all duration-500"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center border border-white/10 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                    <IconComponent className="w-6 h-6 text-zinc-300 group-hover:text-white" />
                  </div>
                  <h3 className="font-space-grotesk text-xl font-bold capitalize text-white">
                    {category.category}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, index) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-inter text-zinc-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="font-inter text-sm text-zinc-500">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Skill Progress Bar */}
                      <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden border border-white/10">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r from-purple-500 via-orange-400 to-blue-500"
                          style={{
                            width: visibleSkills.has(category.category) ? `${skill.level}%` : '0%',
                            transitionDelay: `${index * 0.1}s`
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Category Badge */}
                <div className="mt-6 pt-4 border-t border-white/10">
                  <span className="inline-flex items-center px-3 py-1 bg-white/10 text-zinc-400 rounded-full text-xs font-inter border border-white/10">
                    {category.skills.length} Skills
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Experience Summary */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="space-y-2">
              <div className="font-space-grotesk text-3xl font-bold text-purple-400">5+</div>
              <div className="font-inter text-zinc-400">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="font-space-grotesk text-3xl font-bold text-orange-400">50+</div>
              <div className="font-inter text-zinc-400">Projects Completed</div>
            </div>
            <div className="space-y-2">
              <div className="font-space-grotesk text-3xl font-bold text-blue-400">20+</div>
              <div className="font-inter text-zinc-400">Technologies</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

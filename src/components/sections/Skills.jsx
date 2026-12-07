import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import { skillCategories } from '../../data/skills';
import SpotlightCard from '../ui/SpotlightCard';
import { ScrollRevealText } from '../ui/ScrollReveal';
import {
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiSocketdotio,
  SiIntellijidea
} from 'react-icons/si';
import { FaJava, FaDatabase, FaKey, FaNetworkWired, FaServer, FaCodeBranch, FaCogs } from 'react-icons/fa';
import { VscCode } from 'react-icons/vsc';
import { DiDatabase } from 'react-icons/di';
import { BsDiagram3, BsHddStack } from 'react-icons/bs';
import { TbApi, TbBrandOauth } from 'react-icons/tb';
import { BiGitBranch } from 'react-icons/bi';

const skillIcons = {
  "Java": <FaJava className="text-[#f89820]" />,
  "JavaScript": <SiJavascript className="text-[#f7df1e]" />,
  "SQL": <DiDatabase className="text-[#336791]" />,

  "Node.js": <SiNodedotjs className="text-[#68a063]" />,
  "Express.js": <SiExpress className="text-[var(--text-primary)]" />,
  "REST APIs": <TbApi className="text-[var(--accent-primary)]" />,
  "Authentication": <TbBrandOauth className="text-[var(--accent-primary)]" />,
  "JWT": <FaKey className="text-[var(--accent-primary)]" />,
  "Socket.IO": <SiSocketdotio className="text-[var(--text-primary)]" />,

  "PostgreSQL": <SiPostgresql className="text-[#336791]" />,
  "MongoDB": <SiMongodb className="text-[#47a248]" />,
  "Redis": <SiRedis className="text-[#dc382d]" />,
  "Docker": <SiDocker className="text-[#2496ed]" />,
  "BullMQ": <FaServer className="text-[var(--accent-primary)]" />,

  "Data Structures and Algorithms": <FaCogs className="text-[var(--accent-primary)]" />,
  "Object-Oriented Programming": <FaCodeBranch className="text-[var(--accent-primary)]" />,
  "DBMS": <FaDatabase className="text-[var(--accent-primary)]" />,
  "Operating Systems": <BsHddStack className="text-[var(--accent-primary)]" />,
  "Computer Networks": <FaNetworkWired className="text-[var(--accent-primary)]" />,
  "System Design": <BsDiagram3 className="text-[var(--accent-primary)]" />,

  "Git": <SiGit className="text-[#f05032]" />,
  "GitHub": <SiGithub className="text-[var(--text-primary)]" />,
  "VS Code": <VscCode className="text-[#0078d4]" />,
  "IntelliJ IDEA": <SiIntellijidea className="text-[var(--text-primary)]" />,
  "Postman": <SiPostman className="text-[#ff6c37]" />
};


const skillColors = {
  "Java": "#f89820",
  "JavaScript": "#f7df1e",
  "SQL": "#336791",
  "Node.js": "#68a063",
  "Express.js": "var(--text-primary)",
  "REST APIs": "var(--accent-primary)",
  "Authentication": "var(--accent-primary)",
  "JWT": "var(--accent-primary)",
  "Socket.IO": "var(--text-primary)",
  "PostgreSQL": "#336791",
  "MongoDB": "#47a248",
  "Redis": "#dc382d",
  "Docker": "#2496ed",
  "BullMQ": "var(--accent-primary)",
  "Data Structures and Algorithms": "var(--accent-primary)",
  "Object-Oriented Programming": "var(--accent-primary)",
  "DBMS": "var(--accent-primary)",
  "Operating Systems": "var(--accent-primary)",
  "Computer Networks": "var(--accent-primary)",
  "System Design": "var(--accent-primary)",
  "Git": "#f05032",
  "GitHub": "var(--text-primary)",
  "VS Code": "#0078d4",
  "IntelliJ IDEA": "var(--text-primary)",
  "Postman": "#ff6c37"
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <SectionHeading>Technical Skills</SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SpotlightCard key={index} className="rounded-xl h-full">
              <div
                className="rounded-xl border p-6 h-full transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-secondary)',
                  boxShadow: 'var(--shadow-sm)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-primary)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-secondary)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--accent-primary)' }}>
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="text-sm px-3 py-1.5 rounded-md flex items-center gap-2 transition-all duration-200 hover:scale-[1.02]"
                    style={{
                      backgroundColor: 'var(--bg-tertiary)',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border-secondary)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = skillColors[skill] || 'var(--accent-primary)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-secondary)';
                    }}
                  >
                    <span className="text-base flex items-center">
                      {skillIcons[skill] || <BiGitBranch />}
                    </span>
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

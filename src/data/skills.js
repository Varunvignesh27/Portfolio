import {
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiMui,
  SiJavascript,
  SiC,
  SiCplusplus,
  SiReact,
  SiSpringboot,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiFigma,
  SiPostgresql,
  SiFirebase,
  SiDocker,
  SiRailway,
  SiRender,
} from 'react-icons/si';
import { FaJava, FaNetworkWired, FaSms, FaDatabase } from 'react-icons/fa';
import { GrOracle } from 'react-icons/gr';
import {
  LuLayoutTemplate,
  LuSmartphone,
  LuLayers,
  LuSparkles,
  LuServer,
  LuRadio,
  LuZap,
  LuShieldCheck,
  LuDatabase,
  LuGauge,
  LuCloud,
  LuGitBranch,
  LuCode,
  LuBug,
  LuLock,
} from 'react-icons/lu';

export const skillCategories = [
  {
    title: 'Languages',
    description: 'Core programming and markup languages I build with.',
    items: [
      { name: 'C++', icon: SiCplusplus },
      { name: 'Java', icon: FaJava },
      { name: 'C', icon: SiC },
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss },
      { name: 'JavaScript', icon: SiJavascript },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    description: 'UI libraries and backend frameworks for scalable apps.',
    items: [
      { name: 'React', icon: SiReact },
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Bootstrap', icon: SiBootstrap },
      { name: 'Material UI', icon: SiMui },
      { name: 'REST APIs', icon: FaNetworkWired },
    ],
  },
  {
    title: 'Databases',
    description: 'Relational and NoSQL data stores for reliable persistence.',
    items: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'TiDB Cloud', icon: FaDatabase },
      { name: 'MongoDB', icon: SiMongodb },
      // { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'Oracle XE', icon: GrOracle },
      { name: 'Firebase', icon: SiFirebase }
    ],
  },
  {
    title: 'Tools & Cloud',
    description: 'Version control, containers, design, and deployment platforms.',
    items: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Figma', icon: SiFigma },
      { name: 'Docker', icon: SiDocker },
      { name: 'Twilio API', icon: FaSms },
      { name: 'Railway', icon: SiRailway },
      { name: 'Render', icon: SiRender },
    ],
  },
];

export const coreSkillCategories = [
  {
    title: 'Frontend Engineering',
    description: 'Crafting fast, accessible, and interactive user experiences.',
    items: [
      { name: 'Responsive UI Design', icon: LuSmartphone },
      { name: 'Component Architecture', icon: LuLayoutTemplate },
      { name: 'State Management', icon: LuLayers },
      { name: 'Motion & Animations', icon: LuSparkles },
    ],
  },
  {
    title: 'Backend Architecture',
    description: 'Building reliable server-side systems and real-time APIs.',
    items: [
      { name: 'MVC & RESTful APIs', icon: LuServer },
      { name: 'Real-Time WebSockets', icon: LuRadio },
      { name: 'Caching Strategies', icon: LuZap },
      { name: 'Rate Limiting', icon: LuShieldCheck },
    ],
  },
  {
    title: 'Database & Cloud',
    description: 'Structuring data and shipping applications to production.',
    items: [
      { name: 'Schema & Data Modeling', icon: LuDatabase },
      { name: 'Query Optimization', icon: LuGauge },
      { name: 'Cloud Deployment', icon: LuCloud },
      { name: 'CI/CD Workflows', icon: LuGitBranch },
    ],
  },
  {
    title: 'Problem Solving & Practices',
    description: 'Writing clean, maintainable, and secure code.',
    items: [
      { name: 'Data Structures & Algorithms', icon: LuCode },
      { name: 'Debugging & Profiling', icon: LuBug },
      { name: 'API Security & Auth', icon: LuLock },
      { name: 'Git Collaboration', icon: LuGitBranch },
    ],
  },
];

export const skills = skillCategories.flatMap((group) =>
  group.items.map((item) => ({ ...item, category: group.title }))
);

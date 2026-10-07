import {
  siCss,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siMariadb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siNpm,
  siPhp,
  siPostgresql,
  siReact,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siVite,
} from 'simple-icons'
import vscodeSvg from '../assets/vscode.svg?raw'

export const skillGroups = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      { name: 'React', icon: siReact },
      { name: 'JavaScript', icon: siJavascript },
      { name: 'HTML', icon: siHtml5 },
      { name: 'CSS', icon: siCss },
      { name: 'Tailwind', icon: siTailwindcss },
      { name: 'Blade', icon: null },
      { name: 'Next.js', icon: siNextdotjs, light: true },
      { name: 'TypeScript', icon: siTypescript },
      { name: 'Vite', icon: siVite },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      { name: 'Laravel', icon: siLaravel },
      { name: 'Express.js', icon: siExpress, light: true },
      { name: 'PHP', icon: siPhp },
      { name: 'Node.js', icon: siNodedotjs },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    items: [
      { name: 'MySQL', icon: siMysql },
      { name: 'PostgreSQL', icon: siPostgresql },
      { name: 'MariaDB', icon: siMariadb },
      { name: 'SQLite', icon: siSqlite },
    ],
  },
  { id: 'tools', label: 'Perangkat', items: [
      { name: 'Git', icon: siGit },
      { name: 'GitHub', icon: siGithub, light: true },
      { name: 'VS Code', svg: vscodeSvg },
      { name: 'Figma', icon: siFigma },
      { name: 'npm', icon: siNpm },
    ],
  },
]

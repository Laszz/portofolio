import {
  siCss,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siMysql,
  siNpm,
  siPhp,
  siReact,
  siTailwindcss,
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
      { name: 'Vite', icon: siVite },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      { name: 'Laravel', icon: siLaravel },
      { name: 'PHP', icon: siPhp },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    items: [
      { name: 'MySQL', icon: siMysql },
    ],
  },
  { id: 'tools', label: 'Tools', items: [
      { name: 'GitHub', icon: siGithub, light: true },
      { name: 'VS Code', svg: vscodeSvg },
      { name: 'npm', icon: siNpm },
    ],
  },
]

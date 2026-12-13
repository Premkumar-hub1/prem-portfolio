import React from 'react';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Terminal,
} from 'lucide-react';

export function LeetCodeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.5 3.5L7.5 12.5L16.5 21.5" />
      <path d="M10.5 16.5H20.5" />
      <path d="M13.5 6.5L17.5 2.5" />
    </svg>
  );
}

export function GitHubBrandIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedInBrandIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const TECH_BADGE_MAP = {
  c: { label: 'C', color: '#A8B9CC' },
  cpp: { label: 'C++', color: '#659BD3' },
  python: { label: 'Py', color: '#3776AB' },
  html: { label: 'H5', color: '#E34F26' },
  css: { label: 'C3', color: '#1572B6' },
  react: { label: 'Re', color: '#61DAFB' },
  tailwind: { label: 'Tw', color: '#38BDF8' },
  ml: { label: 'ML', color: '#39F27A' },
  numpy: { label: 'Np', color: '#4DABCF' },
  pandas: { label: 'Pd', color: '#B8F000' },
  matplotlib: { label: 'Mp', color: '#11557C' },
  sklearn: { label: 'Sk', color: '#F7931E' },
  git: { label: 'Git', color: '#F05032' },
  github: { label: 'GH', color: '#F5F7F5' },
  streamlit: { label: 'St', color: '#FF4B4B' },
  vscode: { label: 'VS', color: '#007ACC' },
  jupyter: { label: 'Jp', color: '#F37626' },
  colab: { label: 'Co', color: '#F9AB00' },
};

export function TechSkillIcon({ iconKey, className = 'w-6 h-6' }) {
  switch (iconKey) {
    case 'c':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 3L28 9.8V22.2L16 29L4 22.2V9.8L16 3Z" stroke="currentColor" strokeWidth="2" />
          <path d="M19.5 12.2C18.5 11.1 17.2 10.5 15.6 10.5C12.5 10.5 10.3 12.8 10.3 16C10.3 19.2 12.5 21.5 15.6 21.5C17.2 21.5 18.6 20.8 19.6 19.7" stroke="#39F27A" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 3L28 9.8V22.2L16 29L4 22.2V9.8L16 3Z" stroke="currentColor" strokeWidth="2" />
          <path d="M13.5 12.2C11.3 12.2 9.8 13.8 9.8 16C9.8 18.2 11.3 19.8 13.5 19.8C14.7 19.8 15.6 19.3 16.2 18.5" stroke="#39F27A" strokeWidth="2" strokeLinecap="round" />
          <path d="M19 16H23M21 14V18" stroke="#39F27A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M24.5 16H27.5M26 14.5V17.5" stroke="#B8F000" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 4C11.5 4 11.8 6 11.8 6V9.5H16.5V10.8H9.5C9.5 10.8 6 10.4 6 15.2C6 20 9 19.7 9 19.7H11V17.2C11 17.2 10.9 14.2 13.9 14.2H18.5C18.5 14.2 21.2 14.2 21.2 11.5V6.8C21.2 6.8 21.6 4 16 4Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16 28C20.5 28 20.2 26 20.2 26V22.5H15.5V21.2H22.5C22.5 21.2 26 21.6 26 16.8C26 12 23 12.3 23 12.3H21V14.8C21 14.8 21.1 17.8 18.1 17.8H13.5C13.5 17.8 10.8 17.8 10.8 20.5V25.2C10.8 25.2 10.4 28 16 28Z" stroke="#39F27A" strokeWidth="1.8" />
          <circle cx="13.7" cy="7.2" r="1" fill="#39F27A" />
          <circle cx="18.3" cy="24.8" r="1" fill="currentColor" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.3" fill="#39F27A" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" stroke="#39F27A" strokeWidth="1.6" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M8.5 13.5C9.7 9.8 12.2 8 15.8 8C20.8 8 21.5 11.7 24.1 12.3C25.8 12.7 27.3 12.1 28.5 10.5C27.3 14.2 24.8 16 21.2 16C16.2 16 15.5 12.3 12.9 11.7C11.2 11.3 9.7 11.9 8.5 13.5Z" stroke="#39F27A" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M3.5 20.5C4.7 16.8 7.2 15 10.8 15C15.8 15 16.5 18.7 19.1 19.3C20.8 19.7 22.3 19.1 23.5 17.5C22.3 21.2 19.8 23 16.2 23C11.2 23 10.5 19.3 7.9 18.7C6.2 18.3 4.7 18.9 3.5 20.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'html':
      return <FileCode2 className={className} />;
    case 'css':
      return <Code2 className={className} />;
    case 'ml':
      return <BrainCircuit className={className} />;
    case 'numpy':
      return <Cpu className={className} />;
    case 'pandas':
      return <Database className={className} />;
    case 'matplotlib':
      return <BarChart3 className={className} />;
    case 'sklearn':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="11" cy="18" r="6" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="21" cy="14" r="5" stroke="#39F27A" strokeWidth="1.8" />
          <path d="M14.5 14.5L17.5 16.5" stroke="#B8F000" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'git':
      return <GitBranch className={className} />;
    case 'github':
      return <GitHubBrandIcon className={className} />;
    case 'streamlit':
      return <Flame className={className} style={{ color: 'var(--accent-neon)' }} />;
    case 'vscode':
      return <Terminal className={className} />;
    case 'jupyter':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <ellipse cx="16" cy="16" rx="11" ry="5.5" transform="rotate(-20 16 16)" stroke="currentColor" strokeWidth="1.8" />
          <ellipse cx="16" cy="16" rx="11" ry="5.5" transform="rotate(20 16 16)" stroke="#39F27A" strokeWidth="1.8" />
          <circle cx="23.5" cy="7.5" r="2" fill="#B8F000" />
          <circle cx="8" cy="24" r="1.8" fill="#39F27A" />
        </svg>
      );
    case 'colab':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="11.5" cy="16" r="5.5" stroke="#39F27A" strokeWidth="2.2" />
          <circle cx="20.5" cy="16" r="5.5" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      );
    default: {
      const badge = TECH_BADGE_MAP[iconKey] || { label: 'DEV', color: '#39F27A' };
      return (
        <span className="text-xs font-bold tracking-tight" style={{ color: badge.color }}>
          {badge.label}
        </span>
      );
    }
  }
}

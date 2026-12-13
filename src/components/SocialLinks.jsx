import React from 'react';
import { Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { GitHubBrandIcon, LeetCodeIcon, LinkedInBrandIcon } from './TechIcons';

export function SocialLinks({ includeEmail = false, size = 'md' }) {
  const { github, linkedin, leetcode, email } = PORTFOLIO_DATA.socials;

  const items = [
    {
      name: github.label,
      href: github.url,
      icon: <GitHubBrandIcon className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />,
    },
    {
      name: linkedin.label,
      href: linkedin.url,
      icon: <LinkedInBrandIcon className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />,
    },
    {
      name: leetcode.label,
      href: leetcode.url,
      icon: <LeetCodeIcon className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />,
    },
  ];

  if (includeEmail) {
    items.push({
      name: email.label,
      href: email.mailto,
      icon: <Mail className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />,
      isMailto: true,
    });
  }

  return (
    <div className="flex items-center gap-3">
      {items.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target={item.isMailto ? undefined : '_blank'}
          rel={item.isMailto ? undefined : 'noopener noreferrer'}
          aria-label={item.name}
          title={item.name}
          className={`group flex items-center justify-center rounded-xl border transition-all duration-300 hover:-translate-y-0.5 ${
            size === 'sm' ? 'h-9 w-9' : 'h-11 w-11'
          }`}
          style={{
            borderColor: 'var(--border-card)',
            backgroundColor: 'var(--bg-card)',
            color: 'var(--text-secondary)',
          }}
        >
          <span className="transition-colors duration-300 group-hover:text-[#39F27A]">
            {item.icon}
          </span>
        </a>
      ))}
    </div>
  );
}

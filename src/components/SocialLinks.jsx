import { Mail } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { profile } from '../data/portfolioData'

export default function SocialLinks({ className = '' }) {
  const items = [
    profile.linkedin && { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin, external: true },
    profile.github && { href: profile.github, label: 'GitHub', Icon: Github, external: true },
    { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
  ].filter(Boolean)

  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {items.map(({ href, label, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:border-accent hover:text-accent"
          >
            <Icon size={17} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

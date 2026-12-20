import { ArrowUp } from 'lucide-react'
import { profile } from '../data/portfolioData'
import SocialLinks from './SocialLinks'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold">{profile.name}</p>
          <p className="text-sm text-muted">{profile.tagline}</p>
        </div>
        <SocialLinks />
        <div className="flex items-center gap-4">
          <p className="text-xs text-muted">
            &copy; {YEAR} {profile.name}
          </p>
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:border-accent hover:text-accent"
          >
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

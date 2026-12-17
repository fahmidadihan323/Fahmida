import { activeSocialLinks } from '../config/socialLinks'
export default function SocialIcons({ className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {activeSocialLinks.map(({ id, label, icon: Icon, url }) => (
        <li key={id}>
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:border-gold hover:text-gold">
            <Icon size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

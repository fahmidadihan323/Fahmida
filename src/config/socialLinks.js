import { Facebook, Instagram, Linkedin, Palette, Dribbble, Globe, Twitter, Youtube, Music2, AtSign, Send,
  MessageSquare, Github, Gitlab, Briefcase, Rss } from 'lucide-react'

// ====== EDIT HERE: one URL per platform. Leave url '' and the icon is hidden automatically. ======
export const socialLinks = [
  { id: 'facebook', label: 'Facebook (Personal Profile)', icon: Facebook, url: 'https://www.facebook.com/fahmida.etu.184668' },
  { id: 'facebookPage', label: 'Facebook (Professional Page)', icon: Facebook, url: '' },
  { id: 'instagram', label: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/fahmidabegumetu/' },
  { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/fahmidabegum985/' },
  { id: 'behance', label: 'Behance', icon: Palette, url: 'https://www.behance.net/fahmidabegum3' },
  { id: 'dribbble', label: 'Dribbble', icon: Dribbble, url: '' },
  { id: 'pinterest', label: 'Pinterest', icon: Globe, url: '' },
  { id: 'x', label: 'X / Twitter', icon: Twitter, url: '' },
  { id: 'youtube', label: 'YouTube', icon: Youtube, url: '' },
  { id: 'tiktok', label: 'TikTok', icon: Music2, url: '' },
  { id: 'threads', label: 'Threads', icon: AtSign, url: '' },
  { id: 'telegram', label: 'Telegram', icon: Send, url: '' },
  { id: 'discord', label: 'Discord', icon: MessageSquare, url: '' },
  { id: 'github', label: 'GitHub', icon: Github, url: '' },
  { id: 'gitlab', label: 'GitLab', icon: Gitlab, url: '' },
  { id: 'fiverr', label: 'Fiverr', icon: Briefcase, url: '' },
  { id: 'upwork', label: 'Upwork', icon: Briefcase, url: '' },
  { id: 'freelancer', label: 'Freelancer.com', icon: Briefcase, url: '' },
  { id: '99designs', label: '99designs', icon: Briefcase, url: '' },
  { id: 'blog', label: 'Personal Blog', icon: Rss, url: '' },
  { id: 'website', label: 'Existing Website', icon: Globe, url: '' }
]

const isValid = (u) => { try { return ['http:', 'https:'].includes(new URL(u).protocol) } catch { return false } }
export const activeSocialLinks = socialLinks.filter((s) => s.url && isValid(s.url))

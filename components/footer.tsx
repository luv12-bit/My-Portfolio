import { Github, Linkedin, Twitter, Instagram } from "lucide-react"
import Link from "next/link"

const socialLinks = [
  { icon: Github, href: "https://github.com/luv12-bit", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/luv-maken/", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com/maken_luv72382", label: "Twitter" },
  { icon: Instagram, href: "https://www.instagram.com/luv_maken/", label: "Instagram" },
]

export function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Luv Maken. All rights reserved.</p>

        <div className="flex items-center gap-4">
          {socialLinks.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label={social.label}
            >
              <social.icon size={18} />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}

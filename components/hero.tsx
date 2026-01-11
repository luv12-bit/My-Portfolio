"use client"

import { Github, Linkedin, Twitter, Instagram, Mail, Code2, Sparkles } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const socialLinks = [
  { icon: Github, href: "https://github.com/luv12-bit", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/luv-maken/", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com/maken_luv72382", label: "Twitter" },
  { icon: Instagram, href: "https://www.instagram.com/luv_maken/", label: "Instagram" },
]

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-float-slow" />
        <div
          className="absolute top-1/2 left-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Floating icons */}
        <Code2
          className="absolute top-32 right-1/4 text-primary/20 w-8 h-8 animate-float"
          style={{ animationDelay: "1s" }}
        />
        <Sparkles
          className="absolute bottom-40 left-1/4 text-teal-400/20 w-6 h-6 animate-float-slow"
          style={{ animationDelay: "0.5s" }}
        />
      </div>

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side - Info */}
        <div className="space-y-6">
          <div className="space-y-2 opacity-0 animate-fade-in-up">
            <p className="text-muted-foreground font-medium tracking-wide">Hi, I&apos;m</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
              <span className="bg-gradient-to-r from-foreground via-primary to-teal-400 bg-clip-text text-transparent animate-gradient">
                Luv Maken
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground flex items-center gap-2">
              <span className="text-primary">{"<"}</span>
              Web Developer
              <span className="text-primary">{"/>"}</span>
            </p>
          </div>

          <p className="text-muted-foreground leading-relaxed max-w-lg opacity-0 animate-fade-in-up animation-delay-200">
            I build accessible, pixel-perfect digital experiences for the web. Currently pursuing B.Tech at KIIT
            University, passionate about creating modern, user-friendly websites that bring ideas to life.
          </p>

          <div className="flex items-center gap-3 pt-4 opacity-0 animate-fade-in-up animation-delay-400">
            {socialLinks.map((social, index) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-3 bg-card border border-border rounded-xl hover:border-primary hover:bg-primary/10 transition-all duration-300"
                aria-label={social.label}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <social.icon size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {social.label}
                </span>
              </Link>
            ))}
            <Link
              href="mailto:lumaken107@gmail.com"
              className="group relative p-3 bg-card border border-border rounded-xl hover:border-primary hover:bg-primary/10 transition-all duration-300"
              aria-label="Email"
            >
              <Mail size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Email
              </span>
            </Link>
          </div>

          <div className="flex flex-wrap gap-4 pt-6 opacity-0 animate-fade-in-up animation-delay-600">
            <Link
              href="#contact"
              className="group relative px-8 py-4 bg-gradient-to-r from-primary to-teal-500 text-primary-foreground rounded-xl font-semibold overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
            >
              <span className="relative z-10">Get in Touch</span>
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link
              href="#projects"
              className="group px-8 py-4 bg-card border border-border text-foreground rounded-xl font-semibold hover:border-primary hover:text-primary transition-all hover:-translate-y-0.5"
            >
              View Projects
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end opacity-0 animate-scale-in animation-delay-400">
          <div className="relative group">
            {/* Subtle animated ring */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-teal-400 to-cyan-400 rounded-full blur opacity-30 group-hover:opacity-50 animate-gradient transition-opacity duration-500" />

            {/* Image container with border */}
            <div className="relative p-1 bg-gradient-to-r from-primary via-teal-400 to-cyan-400 rounded-full animate-gradient">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden bg-background">
                {/* Darker overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/60 z-10 pointer-events-none" />
                <Image
                  src="/profile.png"
                  alt="Luv Maken"
                  fill
                  className="object-cover object-top scale-110 group-hover:scale-115 transition-transform duration-700 brightness-75 contrast-105 saturate-90"
                  priority
                />
              </div>
            </div>

            {/* Floating tech badges */}
            <div className="absolute -top-2 -right-2 px-3 py-1.5 bg-card border border-border rounded-full text-xs font-medium text-primary animate-float shadow-lg">
              React
            </div>
            <div className="absolute -bottom-2 -left-4 px-3 py-1.5 bg-card border border-border rounded-full text-xs font-medium text-teal-400 animate-float-slow shadow-lg">
              Node.js
            </div>
            <div
              className="absolute top-1/2 -right-6 px-3 py-1.5 bg-card border border-border rounded-full text-xs font-medium text-cyan-400 animate-float shadow-lg"
              style={{ animationDelay: "1s" }}
            >
              JavaScript
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center p-2">
          <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}

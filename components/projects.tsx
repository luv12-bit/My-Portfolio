"use client"

import { ExternalLink, Github } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "Compressify - Image Compressor",
    description:
      "A modern image compression tool with drag & drop upload, quality control, resize options, and multiple format support. Features a glassmorphism UI design with real-time preview.",
    image: "/compressify-preview.jpg",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://luv12-bit.github.io/Compressify/",
    githubUrl: "https://github.com/luv12-bit/Compressify",
  },
  {
    title: "Tic-Tac-Toe Game",
    description:
      "A classic Tic Tac Toe game that challenges players to outsmart each other by forming three in a row before their opponent. Features smooth animations and score tracking.",
    image: "/tic-tac-toe-game-interface.jpg",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://luv12-bit.github.io/Tic-Tac-Toe/",
    githubUrl: "https://github.com/luv12-bit/Tic-Tac-Toe",
  },
  {
    title: "Vino & Pasta - Restaurant Website",
    description:
      "An Italian restaurant website serving authentic flavors with a perfect pairing of wine and hearty pasta dishes. Elegant design with smooth scrolling.",
    image: "/italian-restaurant-website-elegant.jpg",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://luv12-bit.github.io/Vino-Pasta/",
    githubUrl: "https://github.com/luv12-bit/Vino-Pasta",
  },
  {
    title: "Number Guessing Game",
    description:
      "A fun number guessing game where players try to find the hidden number by making smart guesses with hints. Colorful UI with difficulty levels.",
    image: "/number-guessing-game-colorful.jpg",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://luv12-bit.github.io/GuessingNumber/",
    githubUrl: "https://github.com/luv12-bit/GuessingNumber",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group rounded-2xl border border-border/50 bg-card/30 p-4 hover:border-primary/30 transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project Image with rounded corners */}
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative aspect-[16/10] rounded-xl overflow-hidden mb-6"
              >
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>

              {/* Project Info */}
              <div className="space-y-4 px-2">
                <h3 className="text-xl font-bold text-foreground">{project.title}</h3>

                <p className="text-muted-foreground leading-relaxed line-clamp-3 text-sm">{project.description}</p>

                {/* Tags with purple/primary colored text and border */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium text-primary border border-primary/30 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links - show on hover */}
                <div className="flex items-center gap-4 pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </Link>
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github size={16} />
                    Source Code
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View more button */}
        <div className="mt-16 text-center">
          <Link
            href="https://github.com/luv12-bit"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-card border border-border text-foreground rounded-full font-semibold hover:border-primary hover:text-primary transition-all hover:-translate-y-0.5"
          >
            <Github size={20} />
            View More on GitHub
            <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

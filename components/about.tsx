"use client"

import { Code, Coffee, MapPin, GraduationCap, Heart, Sparkles } from "lucide-react"

const highlights = [
  {
    icon: GraduationCap,
    label: "Education",
    value: "B.Tech @ KIIT",
    color: "text-primary",
  },
  {
    icon: Code,
    label: "Focus",
    value: "Full Stack Dev",
    color: "text-teal-400",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India",
    color: "text-cyan-400",
  },
  {
    icon: Coffee,
    label: "Fuel",
    value: "Coffee & Code",
    color: "text-amber-400",
  },
]

export function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6">
            <Sparkles size={14} className="text-primary" />
            <span className="text-primary text-sm font-medium">Get to Know Me</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About <span className="bg-gradient-to-r from-primary to-teal-400 bg-clip-text text-transparent">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left Side - Main Content */}
          <div className="lg:col-span-3 space-y-6">
            <div className="relative">
              <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-teal-400 to-transparent rounded-full" />

              <div className="space-y-6 text-muted-foreground leading-relaxed pl-6">
                <p className="text-lg">
                  Hey there! I&apos;m a passionate <span className="text-foreground font-semibold">web developer</span>{" "}
                  who loves creating modern, user-friendly websites that bring ideas to life. Currently pursuing my
                  B.Tech degree at <span className="text-primary font-semibold">KIIT University</span> (2023-2027).
                </p>

                <p>
                  My journey in tech started with a fascination for how things work on the web. Since then, I&apos;ve
                  developed expertise in both frontend and backend technologies — from{" "}
                  <span className="text-foreground font-medium">React</span> and{" "}
                  <span className="text-foreground font-medium">Tailwind CSS</span> to{" "}
                  <span className="text-foreground font-medium">Node.js</span> and various databases.
                </p>

                <p>
                  Outside of coding, I love to{" "}
                  <span className="inline-flex items-center gap-1 text-foreground font-medium">
                    <Heart size={14} className="text-red-400" /> travel
                  </span>
                  . Exploring new places inspires my creativity and helps me see the world from different perspectives —
                  which I bring into my work. Whether it&apos;s solving a tricky bug or discovering a new city, I love
                  challenges that help me grow.
                </p>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              {highlights.map((item, index) => (
                <div
                  key={item.label}
                  className="group p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-all duration-300"
                >
                  <item.icon size={20} className={`${item.color} mb-2`} />
                  <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                  <p className="text-sm font-semibold text-foreground">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Stats Card */}
          <div className="lg:col-span-2">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-teal-400/20 rounded-2xl blur-lg" />
              <div className="relative bg-card border border-border rounded-2xl p-8 space-y-6">
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <Code size={18} className="text-primary" />
                  What I Do
                </h3>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Frontend Development</span>
                      <span className="text-primary font-medium">90%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full w-[90%] bg-gradient-to-r from-primary to-teal-400 rounded-full" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Backend Development</span>
                      <span className="text-primary font-medium">75%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full w-[75%] bg-gradient-to-r from-primary to-teal-400 rounded-full" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">UI/UX Design</span>
                      <span className="text-primary font-medium">70%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full w-[70%] bg-gradient-to-r from-primary to-teal-400 rounded-full" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Problem Solving</span>
                      <span className="text-primary font-medium">85%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full w-[85%] bg-gradient-to-r from-primary to-teal-400 rounded-full" />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground text-center">Always learning, always growing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

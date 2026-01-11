const experiences = [
  {
    period: "2023 — 2027",
    title: "B.Tech in Computer Science",
    company: "KIIT University",
    description: "Pursuing Bachelor's degree with focus on web development, data structures, and algorithms.",
    skills: ["Web Development", "DSA", "Python", "Java"],
  },
  {
    period: "2021 — 2023",
    title: "12th Grade",
    company: "DAV School",
    description: "Completed higher secondary education with focus on science and mathematics.",
    skills: ["Physics", "Chemistry", "Mathematics"],
  },
  {
    period: "2019 — 2021",
    title: "10th Grade",
    company: "DAV School",
    description: "Completed secondary education with strong foundation in core subjects.",
    skills: ["Science", "Mathematics", "English"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Education & Experience</h2>
          <div className="w-20 h-1 bg-primary rounded-full" />
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group grid md:grid-cols-[200px_1fr] gap-4 p-6 rounded-xl hover:bg-secondary/30 transition-colors"
            >
              <span className="text-sm text-muted-foreground font-mono">{exp.period}</span>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {exp.title} · <span className="text-primary">{exp.company}</span>
                </h3>
                <p className="text-muted-foreground">{exp.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

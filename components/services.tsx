import { Code, Palette, Smartphone } from "lucide-react"

const services = [
  {
    icon: Code,
    title: "Web Development",
    description:
      "I design responsive websites that reflect your vision. My focus is on performance, creativity, and engaging experiences.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "I create clean interfaces with thoughtful user flows. My goal is making digital products intuitive, accessible, and enjoyable.",
  },
  {
    icon: Smartphone,
    title: "App Design",
    description:
      "I design custom applications that are simple yet powerful. My focus remains on usability, innovation, and seamless interaction.",
  },
]

export function Services() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What I Do</h2>
          <div className="w-20 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group p-8 bg-card border border-border rounded-xl hover:border-primary/50 transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

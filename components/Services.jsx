
import {
  Palette,
  Code2,
  Fingerprint,
  TrendingUp,
  ArrowUpRight
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Palette,
    title: "UI/UX Design",
    description:
      "We craft intuitive and visually engaging interfaces that turn complex ideas into effortless digital experiences.",
    tags: ["Wireframing", "Prototyping", "User Research"]
  },
  {
    number: "02",
    icon: Code2,
    title: "Web Development",
    description:
      "We build fast, scalable and responsive websites using modern technologies to bring your digital vision to life.",
    tags: ["Next.js", "React", "Responsive"]
  },
  {
    number: "03",
    icon: Fingerprint,
    title: "Brand Identity",
    description:
      "We create distinctive brand identities that communicate your story and make your business unforgettable.",
    tags: ["Logo Design", "Strategy", "Visual Identity"]
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "We help brands grow their online presence through creative campaigns and meaningful digital strategies.",
    tags: ["SEO", "Social Media", "Growth"]
  }
];

export default function Services() {
  return (
    <section className="services-section" id="services">

      <div className="section-heading">
        <div>
          <span className="section-label">
            WHAT WE DO
          </span>

          <h2>
            Ideas into <span>impact.</span>
          </h2>
        </div>

        <p>
          We combine creativity, technology and strategy
          to create digital solutions that move brands
          forward.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article className="service-card" key={service.number}>

              <div className="service-card-top">
                <span className="service-number">
                  / {service.number}
                </span>

                <div className="service-icon">
                  <Icon size={25} strokeWidth={1.6} />
                </div>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="service-card-bottom">
                <span>EXPLORE SERVICE</span>
                <ArrowUpRight size={20} />
              </div>

            </article>
          );
        })}
      </div>

    </section>
  );
}

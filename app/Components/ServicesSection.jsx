import { services } from "@/assets/siteData";

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-[var(--bg-secondary)]">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Our services</p>
          <h2 className="section-heading">Everything your business needs to grow</h2>
          <p className="mt-4 text-[var(--text-secondary)]">
            From concept to completion, we deliver reliable and innovative services that improve performance and efficiency.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="card p-6 transition-shadow hover:shadow-md">
              <h3 className="text-lg font-medium">{service.title}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

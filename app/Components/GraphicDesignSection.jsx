import { graphicDesignServices } from "@/assets/siteData";

const GraphicDesignSection = () => {
  return (
    <section id="graphic-design" className="section-padding">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Creative services</p>
          <h2 className="section-heading">Graphic design &amp; branding</h2>
          <p className="mt-4 text-[var(--text-secondary)]">
            Creative designs using Photoshop, Illustrator, and Figma — from brand identity to digital marketing materials.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {graphicDesignServices.map((service) => (
            <div key={service.title} className="card p-6">
              <h3 className="text-lg font-medium">{service.title}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{service.description}</p>
              <div className="mt-4">
                <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-secondary)]">Tools</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {service.tools.map((tool) => (
                    <span key={tool} className="rounded-md bg-[#4f75fe]/10 px-2 py-0.5 text-xs text-[#4f75fe]">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-secondary)]">Includes</p>
                <ul className="mt-2 grid grid-cols-2 gap-1">
                  {service.features.map((feature) => (
                    <li key={feature} className="text-sm text-[var(--text-secondary)]">• {feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GraphicDesignSection;

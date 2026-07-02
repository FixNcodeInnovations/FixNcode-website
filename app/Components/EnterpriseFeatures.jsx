import { servicePillars } from "@/assets/siteData";

const EnterpriseFeatures = () => {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">What we do</p>
          <h2 className="section-heading">Technology solutions built for real businesses</h2>
          <p className="mt-4 text-[var(--text-secondary)]">
            From software development to hardware repair — comprehensive services under one roof.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
          {servicePillars.map((feature) => (
            <div key={feature.title} className="card p-8">
              <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-[#4f75fe]/10">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#4f75fe" />
                </svg>
              </div>
              <h3 className="text-[1.25rem] font-medium leading-[1.3] tracking-[-0.01em] capitalize">
                {feature.title}
              </h3>
              <p className="mt-3 text-[var(--text-secondary)]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnterpriseFeatures;

import Image from "next/image";
import { allRepairsCovered, repairCategories, repairGallery } from "@/assets/siteData";

const SurveyRepairsSection = () => {
  return (
    <section id="survey-equipment-repairs" className="section-padding bg-[var(--bg-secondary)]">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Specialized service</p>
          <h2 className="section-heading">Survey equipment repairs</h2>
          <p className="mt-4 text-[var(--text-secondary)]">
            We provide complete survey equipment repair services with professional diagnostics, calibration,
            and restoration for field and office devices.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {repairGallery.map((imagePath, idx) => (
            <div key={imagePath} className="relative aspect-square overflow-hidden rounded-xl">
              <Image
                src={imagePath}
                alt={`Survey equipment repair sample ${idx + 1}`}
                fill
                className="object-cover transition-transform duration-300 hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {repairCategories.map((category) => (
            <div key={category.title} className="card p-6">
              <h3 className="text-lg font-medium">{category.title}</h3>
              <ul className="mt-4 space-y-2">
                {category.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4f75fe" strokeWidth="2" className="mt-0.5 shrink-0" aria-hidden="true">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 card p-6">
          <h3 className="text-lg font-medium">All repairs covered</h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {allRepairsCovered.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4f75fe]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SurveyRepairsSection;

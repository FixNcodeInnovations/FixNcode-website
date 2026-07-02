import Image from "next/image";

const HeroImage = () => {
  return (
    <section className="relative w-full">
      <div className="flex w-full">
        <div className="hidden w-8 shrink-0 bg-[#4f75fe] md:block lg:w-12" />
        <div className="relative aspect-[16/9] w-full min-h-[280px] md:aspect-[21/9]">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
            alt="FixNCode Innovations team at work"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="hidden w-8 shrink-0 bg-[#4f75fe] md:block lg:w-12" />
      </div>
    </section>
  );
};

export default HeroImage;

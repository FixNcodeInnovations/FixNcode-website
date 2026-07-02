import React from 'react'
import Image from 'next/image'

const NSSCAutomotive = () => {
  const repairGallery = [
    'https://placehold.co/600x400?text=Repair+1',
    'https://placehold.co/600x400?text=Repair+2',
    'https://placehold.co/600x400?text=Repair+3',
    'https://placehold.co/600x400?text=Repair+4'
  ]

  const repairCategories = [
    {
      title: 'Total Station & Theodolite Repairs',
      details: ['Angle and distance faults', 'Tribrach and optical alignment', 'Display and keypad servicing'],
    },
    {
      title: 'GPS / GNSS Receiver Repairs',
      details: ['Signal and antenna issues', 'Battery and charging systems', 'Port and communication faults'],
    },
    {
      title: 'Auto Level & Digital Level Repairs',
      details: ['Compensator correction', 'Bubble and optical calibration', 'Casing and focus mechanism fixes'],
    },
    {
      title: 'Accessories & Power Systems',
      details: ['Controller and data collector repair', 'Charger and battery pack replacement', 'Cable and connector restoration'],
    },
  ]

  const allRepairsCovered = [
    'Diagnostics and fault tracing',
    'Mechanical and electronic board repairs',
    'Precision calibration and testing',
    'Firmware update and software setup',
    'Preventive servicing and cleaning',
    'Spare parts replacement and quality checks',
  ]

  return (
    <section id="survey-equipment-repairs" className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-sky-600 mb-4">Survey Equipment Repairs</h2>
          <div className="w-24 h-1 bg-sky-600 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We now provide complete survey equipment repair services with professional diagnostics, calibration,
            and restoration for field and office devices.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {repairGallery.map((imagePath, idx) => (
            <div key={imagePath} className="relative h-60 rounded-2xl overflow-hidden shadow-lg border border-white/60">
              <Image
                src={imagePath}
                alt={`Survey equipment repair work sample ${idx + 1}`}
                fill
                className="object-cover transition-transform duration-300 hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {repairCategories.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl p-7 border border-gray-100 hover:border-sky-200 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
              <div className="space-y-2">
                {service.details.map((detail) => (
                  <div key={detail} className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-sky-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-sm text-gray-700">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 text-center">All Survey Equipment Repairs Covered</h3>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-6">
            From minor faults to full restoration, we handle all survey equipment repair requirements and return your
            units ready for accurate field performance.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allRepairsCovered.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl bg-sky-50 border border-sky-100 px-4 py-3">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-600 text-white text-sm">
                  ✓
                </span>
                <span className="text-sm font-medium text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <div className="bg-sky-600 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Need Survey Equipment Repair Support?</h3>
            <p className="text-xl mb-8 opacity-90">
              Send your issue details and our team will provide quick diagnosis and service guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/265993698100"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-sky-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                WhatsApp Us
              </a>
              <a
                href="tel:+265993698100"
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-sky-600 transition-colors duration-300"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NSSCAutomotive
import React from 'react';

const GraphicDesign = () => {
  const services = [
    {
      title: 'Brand Identity Design',
      description: 'Complete brand identity packages including logos, color schemes, and brand guidelines.',
      icon: (
        <svg className="w-16 h-16 text-sky-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      tools: ['Adobe Illustrator', 'Photoshop', 'Figma'],
      features: ['Logo Design', 'Brand Guidelines', 'Color Palettes', 'Typography']
    },
    {
      title: 'Digital Marketing Materials',
      description: 'Eye-catching designs for social media, websites, and digital advertising campaigns.',
      icon: (
        <svg className="w-16 h-16 text-sky-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14z"/>
          <path d="M14 17H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
        </svg>
      ),
      tools: ['Photoshop', 'Figma', 'Canva'],
      features: ['Social Media Graphics', 'Banner Ads', 'Email Templates', 'Web Graphics']
    },
    {
      title: 'Print Design',
      description: 'Professional print materials including business cards, brochures, and promotional materials.',
      icon: (
        <svg className="w-16 h-16 text-sky-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
        </svg>
      ),
      tools: ['Adobe Illustrator', 'InDesign', 'Photoshop'],
      features: ['Business Cards', 'Brochures', 'Flyers', 'Posters']
    },
    {
      title: 'UI/UX Design',
      description: 'User interface and user experience design for websites and mobile applications.',
      icon: (
        <svg className="w-16 h-16 text-sky-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ),
      tools: ['Figma', 'Adobe XD', 'Sketch'],
      features: ['Wireframes', 'Prototypes', 'User Flows', 'Design Systems']
    }
  ];

  const tools = [
    {
      name: 'Adobe Photoshop',
      description: 'Professional image editing and manipulation',
      icon: '🎨'
    },
    {
      name: 'Adobe Illustrator',
      description: 'Vector graphics and logo design',
      icon: '✏️'
    },
    {
      name: 'Figma',
      description: 'Collaborative design and prototyping',
      icon: '🎯'
    },
    {
      name: 'Adobe InDesign',
      description: 'Layout and print design',
      icon: '📄'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Research',
      description: 'Understanding your brand, target audience, and project requirements.'
    },
    {
      step: '02',
      title: 'Concept Development',
      description: 'Creating initial concepts and design directions for your approval.'
    },
    {
      step: '03',
      title: 'Design Creation',
      description: 'Developing the final designs using professional tools and techniques.'
    },
    {
      step: '04',
      title: 'Refinement & Delivery',
      description: 'Finalizing designs and delivering all necessary file formats.'
    }
  ];

  return (
    <section id="graphic-design" className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-sky-600 mb-4">Graphic Design</h2>
          <div className="w-24 h-1 bg-sky-600 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Creative and professional graphic design services using industry-standard tools like Photoshop, 
            Illustrator, and Figma. From brand identity to digital marketing materials, we bring your vision to life.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg hover:shadow-xl p-8 border border-gray-100 hover:border-sky-200 transition-all duration-300">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    {service.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  
                  {/* Tools Used */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Tools Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.tools.map((tool, toolIdx) => (
                        <span key={toolIdx} className="px-3 py-1 bg-sky-100 text-sky-700 text-xs font-medium rounded-full">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    {service.features.map((feature, featureIdx) => (
                      <div key={featureIdx} className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-sky-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tools Section */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Professional Tools We Use</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We utilize industry-standard design tools to create high-quality, professional graphics.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool, idx) => (
              <div key={idx} className="text-center p-6 bg-gray-50 rounded-xl hover:bg-sky-50 transition-colors duration-300">
                <div className="text-4xl mb-3">{tool.icon}</div>
                <h4 className="font-semibold text-gray-800 mb-2">{tool.name}</h4>
                <p className="text-sm text-gray-600">{tool.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Design Process */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Design Process</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A systematic approach to ensure your design project is completed efficiently and meets your expectations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-sky-600 font-bold text-lg">{step.step}</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">{step.title}</h4>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-sky-600 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Bring Your Ideas to Life?</h3>
            <p className="text-xl mb-8 opacity-90">
              Let's create stunning visuals that will make your brand stand out from the competition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://wa.me/265993698100" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-sky-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Start Your Project
              </a>
              <a 
                href="tel:+265993698100"
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-sky-600 transition-colors duration-300"
              >
                Get Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GraphicDesign; 
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Box, Palette, ShoppingBag, Store, FileDown, Star, Package } from 'lucide-react';
import { ImageWithFallback } from './ui/ImageWithFallback';
import { motion } from 'framer-motion';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const services = [
    {
      icon: <ShoppingBag className="text-[#363E92]" size={40} />,
      title: 'Toy Wholesale / Retail Products',
      subtitle: 'Malaysia\'s Pioneer in 3D Printed Toys',
      description:
        'As Malaysia\'s first 3D printing company specializing in toy production, we offer complete toy development and production services from concept design to wholesale distribution. Safe, durable, and market-ready products that stand out in the competitive toy market.',
      image: 'https://images.unsplash.com/photo-1740625942947-26caf3a16d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50ZWQlMjB0b3lzfGVufDF8fHx8MTc2MTYzNTM1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      specs: [
        'Services: Design consultation, prototyping, production, packaging, distribution',
        'Materials: Child-safe, non-toxic certified materials',
        'MOQ: From 100 units (flexible for new designs)',
        'Lead time: 2-4 weeks (depending on complexity)',
        'Applications: Action figures, educational toys, custom designs, collectibles',
        'Advantage: Pioneer expertise in Malaysia\'s 3D printed toy market',
      ],
      isPioneer: true,
    },
    {
      icon: <Box className="text-[#363E92]" size={40} />,
      title: 'Custom 3D Printing & Industrial Production',
      subtitle: 'From Prototype to Mass Production',
      description:
        'High-precision 3D printing for both custom prototypes and industrial-scale production. Perfect for product development, testing, and manufacturing-grade parts with durable materials and rigorous quality control.',
      image: 'https://images.unsplash.com/photo-1752614672115-adcf3e2596af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50ZXIlMjBtYW51ZmFjdHVyaW5nfGVufDF8fHx8MTc2MTYzNTM1NXww&ixlib=rb-4.1.0&q=80&w=1080',
      specs: [
        'Materials: PLA, PETG, ABS, TPU, Nylon, Carbon Fiber, Engineering-grade polymers',
        'Layer resolution: 0.1mm - 0.3mm',
        'Max build volume: 300 x 300 x 400mm',
        'Batch production: 1 - 10,000+ units',
        'Tolerance: ±0.2mm (custom) / ±0.15mm (industrial)',
        'Quality assurance: 100% inspection for production runs',
        'Heat resistance: Up to 230°C (material dependent)',
        'Applications: Prototypes, jigs, fixtures, end-use parts, tooling',
      ],
      isPioneer: false,
    },
    {
      icon: <Palette className="text-[#363E92]" size={40} />,
      title: 'Sculptures & Product Mockup',
      subtitle: 'High-Detail Artistic & Prototype Quality',
      description:
        'Highly detailed sculptures, product mockups, and art pieces with exceptional surface quality and hand-finished details. Perfect for visual prototypes, display pieces, and collectibles.',
      image: 'https://scontent.cdninstagram.com/v/t51.82787-15/535880148_17852020371527010_303011356456323210_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=MzcwMTkxNTIyNjMwOTkxMjMxNg%3D%3D.3-ccb1-7&ccb=1-7&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=n-d7IqL4ceIQ7kNvwEEcF7W&_nc_oc=AdnzLtOhMvyru6WqDNcF69ptCHFXa4bNrDq3nKHQLO8m6yZJoBvg8fp_jdF3J42Wxxs&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=eI6_mUrNzrDNVVVYAartSA&oh=00_Afcu17zbcwTeSHN_5IJ89YmCCKFoWMp50ROW_TNHY3n1ww&oe=6906620E',
      specs: [
        'Materials: High-detail resin, PLA with smooth finish',
        'Layer resolution: 0.025mm - 0.1mm (resin)',
        'Size range: 5cm - 50cm height',
        'Finishing: Sanding, priming, painting available',
        'Perfect for: Product mockups, collectibles, display pieces, awards, custom gifts',
        'Applications: Visual prototypes, presentation models, artistic sculptures',
      ],
      isPioneer: false,
    },
    {
      icon: <Store className="text-[#363E92]" size={40} />,
      title: 'Booth / Pop-up / Ready-Made Shop',
      subtitle: 'Exhibition & Retail Solutions',
      description:
        'Custom-designed booth components, display fixtures, and pop-up shop elements that are lightweight, portable, and eye-catching.',
      image: 'https://images.unsplash.com/photo-1759159091728-e2c87b9d9315?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwd29ya3Nob3AlMjBtYWNoaW5lc3xlbnwxfHx8fDE3NjE2MzUzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      specs: [
        'Components: Signage, fixtures, displays, decorative elements',
        'Materials: Lightweight but durable plastics',
        'Customization: Full color printing, branding, unique designs',
        'Portability: Designed for easy assembly/disassembly',
        'Applications: Trade shows, retail pop-ups, exhibitions, events',
      ],
      isPioneer: false,
    },
    {
      icon: <Package className="text-[#363E92]" size={40} />,
      title: 'Selling Filament',
      subtitle: 'Premium 3D Printing Materials',
      description:
        'High-quality 3D printing filaments in various materials and colors. Perfect for hobbyists, professionals, and businesses looking for reliable printing materials with consistent quality.',
      image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50aW5nJTIwZmlsYW1lbnR8ZW58MXx8fHwxNzYzMjc4MzQzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      specs: [
        'Materials Available: PLA, PETG, ABS, TPU, Nylon, Wood-fill, Metal-fill',
        'Spool Sizes: 1kg standard (custom sizes available)',
        'Diameter: 1.75mm ±0.03mm tolerance',
        'Color Range: 20+ standard colors plus custom colors',
        'Quality: Vacuum sealed packaging, moisture-free guarantee',
        'Applications: All FDM 3D printers, hobbyist to industrial use',
      ],
      isPioneer: false,
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-[#363E92] to-[#2d3278] text-white py-16 md:py-20"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{ fontSize: 'clamp(36px, 5vw, 48px)', fontFamily: 'Poppins' }}
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ fontSize: '20px' }} 
            className="mt-4 max-w-3xl mx-auto opacity-90"
          >
            Comprehensive 3D printing solutions from prototyping to mass production
          </motion.p>
        </div>
      </motion.section>

      {/* Services Detail Sections */}
      <div className="py-12">
        {services.map((service, index) => (
          <section
            key={index}
            className={index % 2 === 0 ? 'bg-white' : 'bg-[#F5F5F5]'}
            id={`service-${index}`}
          >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-16 md:py-20">
              <div
                className={`grid md:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  index % 2 === 0 ? '' : 'md:flex-row-reverse'
                }`}
              >
                {/* Image */}
                <motion.div 
                  initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={index % 2 === 0 ? 'md:order-1' : 'md:order-2'}
                >
                  <div className="rounded-xl overflow-hidden aspect-[4/3] shadow-lg hover:shadow-2xl transition-shadow duration-300">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div 
                  initial={{ x: index % 2 === 0 ? 50 : -50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={index % 2 === 0 ? 'md:order-2' : 'md:order-1'}
                >
                  <div className="mb-4 flex items-center gap-3">
                    {service.icon}
                    {service.isPioneer && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#363E92] text-white rounded-full" style={{ fontSize: '12px' }}>
                        <Star size={14} className="fill-white" />
                        Pioneer in Malaysia
                      </span>
                    )}
                  </div>
                  <h2 className="text-[#363E92] mb-2" style={{ fontSize: 'clamp(24px, 4vw, 32px)' }}>
                    {service.title}
                  </h2>
                  <p className="text-gray-500 mb-4" style={{ fontSize: '16px' }}>
                    {service.subtitle}
                  </p>
                  <p className="text-gray-700 mb-6" style={{ fontSize: '18px', lineHeight: '1.7' }}>
                    {service.description}
                  </p>

                  {/* Specs */}
                  <Card
                    className="p-6 border-0 mb-6"
                    style={{
                      borderRadius: '12px',
                      boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
                    }}
                  >
                    <h4 className="mb-4" style={{ fontSize: '18px' }}>
                      Technical Specifications
                    </h4>
                    <ul className="space-y-2">
                      {service.specs.map((spec, specIndex) => (
                        <motion.li 
                          key={specIndex} 
                          initial={{ x: -20, opacity: 0 }}
                          whileInView={{ x: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: specIndex * 0.05 }}
                          className="flex items-start gap-2"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-[#363E92] mt-2 flex-shrink-0" />
                          <span className="text-gray-700" style={{ fontSize: '16px' }}>
                            {spec}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </Card>

                  <div className="flex flex-wrap gap-4">
                    <Button
                      onClick={() => onNavigate('contact')}
                      className="bg-[#363E92] text-white hover:bg-[#2d3278] hover:scale-105 transition-all duration-200"
                      style={{ borderRadius: '12px' }}
                    >
                      Request Quote
                    </Button>
                    <Button
                      variant="outline"
                      className="border-2 border-[#363E92] text-[#363E92] hover:bg-[#363E92] hover:text-white hover:scale-105 transition-all duration-200"
                      style={{ borderRadius: '12px' }}
                    >
                      <FileDown size={16} className="mr-2" />
                      Download Spec Sheet
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Process Overview */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#363E92] to-[#2d3278] text-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-white mb-12 text-center"
            style={{ fontSize: 'clamp(24px, 4vw, 36px)' }}
          >
            Our Process
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Consultation', desc: 'Discuss your project requirements' },
              { step: '02', title: 'Quote', desc: 'Receive detailed pricing and timeline' },
              { step: '03', title: 'Production', desc: 'We manufacture to exact specifications' },
              { step: '04', title: 'Delivery', desc: 'Quality-checked and delivered on time' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className="p-6 bg-white/10 backdrop-blur-sm border-white/20 text-center hover:bg-white/20 transition-all duration-300 hover:scale-105"
                  style={{ borderRadius: '12px' }}
                >
                  <div
                    className="text-white/60 mb-3"
                    style={{ fontSize: '32px', fontFamily: 'Poppins' }}
                  >
                    {item.step}
                  </div>
                  <h3 className="text-white mb-2" style={{ fontSize: '20px' }}>
                    {item.title}
                  </h3>
                  <p className="text-white/80" style={{ fontSize: '14px' }}>
                    {item.desc}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-16 md:py-20"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <h2 className="text-[#363E92] mb-6" style={{ fontSize: 'clamp(24px, 4vw, 32px)' }}>
            Ready to Start Your Project?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto" style={{ fontSize: '18px' }}>
            Get in touch with our team to discuss your requirements and receive a custom quote.
          </p>
          <Button
            onClick={() => onNavigate('contact')}
            className="bg-[#363E92] text-white hover:bg-[#2d3278] hover:scale-105 transition-all duration-200"
            style={{
              padding: '16px 28px',
              fontSize: '18px',
              borderRadius: '12px',
              boxShadow: '0 8px 24px rgba(54, 62, 146, 0.12)',
            }}
          >
            Get a Quote
          </Button>
        </div>
      </motion.section>
    </div>
  );
}

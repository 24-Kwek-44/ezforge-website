import { Card } from './ui/card';
import { Button } from './ui/button';
import { MapPin, Calendar, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './ui/ImageWithFallback';
import { motion } from 'framer-motion';

interface ClientsPageProps {
  onNavigate: (page: string) => void;
}

export function ClientsPage({ onNavigate }: ClientsPageProps) {
  const popUpStores = [
    {
      location: 'Bukit Bintang',
      area: 'Kuala Lumpur',
      period: 'Dec 2024 - Jan 2025',
      description: 'Premium toy showcase featuring our 3D printed action figures and collectibles at the heart of KL shopping district. Located at Pavilion KL with high foot traffic and excellent customer engagement. Featured product launches with live demonstrations and interactive displays.',
      image: 'https://images.unsplash.com/photo-1760377294186-8bf28829a368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBwb3AlMjB1cCUyMHN0b3JlfGVufDF8fHx8MTc2MzE3NTkyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      highlights: ['500+ daily visitors', 'Featured product launches', 'Live demonstration area', 'VIP customer events'],
    },
    {
      location: 'Lalaport',
      area: 'Kuala Lumpur',
      period: 'Nov 2024 - Dec 2024',
      description: 'Strategic booth placement at Malaysia\'s newest shopping destination. Showcasing educational toys and STEM products with focus on family engagement. Interactive displays attracted both local and international visitors to this premier retail location.',
      image: 'https://images.unsplash.com/photo-1740377016263-88f2bec96f75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxsJTIwa2lvc2slMjBkaXNwbGF5fGVufDF8fHx8MTc2MzI3ODM0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      highlights: ['New flagship location', 'Interactive product displays', 'Strong sales performance', 'Educational workshops'],
    },
    {
      location: 'TRX',
      area: 'Kuala Lumpur',
      period: 'Oct 2024 - Nov 2024',
      description: 'Upscale pop-up store at Tun Razak Exchange, Malaysia\'s most prestigious commercial district. Featured premium collectibles and limited edition 3D printed art pieces catering to collectors, corporate clients, and enthusiasts seeking unique pieces.',
      image: 'https://images.unsplash.com/photo-1760007418582-331b744dc60f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3klMjBzdG9yZSUyMGRpc3BsYXl8ZW58MXx8fHwxNzYzMTc1OTIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      highlights: ['Luxury segment focus', 'Corporate partnerships', 'High-value transactions', 'Premium location'],
    },
    {
      location: 'Ampang Campus',
      area: 'Ampang, Selangor',
      period: 'Sep 2024 - Oct 2024',
      description: 'Campus-focused exhibition booth showcasing our complete product range to students and faculty. Demonstrated versatility from educational toys to engineering prototypes. Strong engagement with academic community and local technology enthusiasts.',
      image: 'https://images.unsplash.com/photo-1560439514-4e9645039924?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGhpYml0aW9uJTIwYm9vdGh8ZW58MXx8fHwxNzYzMTc1OTIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      highlights: ['Educational outreach', 'Student engagement', 'Technology demonstrations', 'STEM focus'],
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
            Our Pop-Up Stores
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ fontSize: '20px' }} 
            className="mt-4 max-w-3xl mx-auto opacity-90"
          >
            Bringing 3D printed innovations directly to customers across Malaysia
          </motion.p>
        </div>
      </motion.section>

      {/* Pop-Up Stores with Curved Path */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Title */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-[#363E92] mb-2" style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontFamily: 'Poppins' }}>
              Our Pop-Up Store Locations
            </h2>
            <div className="h-1 w-full bg-gradient-to-r from-[#363E92] via-gray-300 to-transparent" style={{ maxWidth: '100%' }}></div>
          </motion.div>

          {/* Curved Path with Location Pins */}
          <div className="relative mb-16" style={{ minHeight: '200px' }}>
            {/* SVG Curved Path */}
            <svg 
              className="absolute inset-0 w-full h-full" 
              viewBox="0 0 1200 200" 
              preserveAspectRatio="none"
              style={{ zIndex: 1 }}
            >
              <motion.path
                d="M 50 150 Q 350 20, 600 100 T 1150 50"
                stroke="#363E92"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </svg>

            {/* Location Pins */}
            <div className="relative w-full h-full" style={{ minHeight: '200px', zIndex: 2 }}>
              {/* Bukit Bintang */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                className="absolute"
                style={{ left: '5%', top: '60%' }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-[#363E92] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <p className="mt-2 text-gray-800" style={{ fontSize: '14px', fontFamily: 'Poppins', whiteSpace: 'nowrap' }}>
                    Bukit Bintang
                  </p>
                </div>
              </motion.div>

              {/* Lalaport */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                className="absolute"
                style={{ left: '30%', top: '10%' }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-[#363E92] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <p className="mt-2 text-gray-800" style={{ fontSize: '14px', fontFamily: 'Poppins', whiteSpace: 'nowrap' }}>
                    Lalaport
                  </p>
                </div>
              </motion.div>

              {/* TRX */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                className="absolute"
                style={{ left: '55%', top: '45%' }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-[#363E92] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <p className="mt-2 text-gray-800" style={{ fontSize: '14px', fontFamily: 'Poppins', whiteSpace: 'nowrap' }}>
                    TRX
                  </p>
                </div>
              </motion.div>

              {/* Ampang Campus */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
                className="absolute"
                style={{ left: '85%', top: '20%' }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-[#363E92] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <p className="mt-2 text-gray-800" style={{ fontSize: '14px', fontFamily: 'Poppins', whiteSpace: 'nowrap' }}>
                    Ampang Campus
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Store Details - Image and Text Layout */}
          <div className="space-y-20 mt-24">
            {popUpStores.map((store, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start"
              >
                {/* Image - Left or Right */}
                <div className={index % 2 === 0 ? 'md:order-1' : 'md:order-2'}>
                  <Card className="overflow-hidden border-0 shadow-xl">
                    <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                      <ImageWithFallback
                        src={store.image}
                        alt={store.location}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </Card>
                </div>

                {/* Details - Right or Left */}
                <div className={index % 2 === 0 ? 'md:order-2' : 'md:order-1'}>
                  <div className="space-y-4">
                    {/* Location Name */}
                    <h3 className="text-[#363E92]" style={{ fontSize: '32px', fontFamily: 'Poppins' }}>
                      {store.location}
                    </h3>

                    {/* Area and Period */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-gray-600" style={{ fontSize: '16px' }}>
                        <MapPin size={18} className="text-[#363E92]" />
                        {store.area}
                      </div>
                      <div className="flex items-center gap-2 text-gray-500" style={{ fontSize: '15px' }}>
                        <Calendar size={18} className="text-[#363E92]" />
                        {store.period}
                      </div>
                    </div>

                    {/* Horizontal Line */}
                    <div className="h-px bg-gray-300 my-4"></div>

                    {/* Description */}
                    <p className="text-gray-700" style={{ fontSize: '16px', lineHeight: '1.8' }}>
                      {store.description}
                    </p>

                    {/* Highlights */}
                    <div className="pt-4">
                      <div className="grid grid-cols-1 gap-2">
                        {store.highlights.map((highlight, idx) => (
                          <motion.div 
                            key={idx}
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-center gap-2"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-[#363E92]"></div>
                            <span className="text-gray-700" style={{ fontSize: '15px' }}>
                              {highlight}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Summary */}
      <section className="py-16 md:py-24 bg-[#F5F5F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <motion.h2 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="text-[#363E92] mb-4" 
              style={{ fontSize: 'clamp(24px, 4vw, 36px)' }}
            >
              Our Impact
            </motion.h2>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-600 max-w-2xl mx-auto" 
              style={{ fontSize: '18px' }}
            >
              Numbers that reflect our commitment to excellence
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { value: '50,000+', label: 'Total Visitors Across Locations' },
              { value: '4', label: 'Pop-Up Store Locations' },
              { value: '98%', label: 'Customer Satisfaction' },
            ].map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className="p-8 text-center border-0 hover:shadow-xl hover:scale-105 transition-all duration-300"
                  style={{
                    borderRadius: '16px',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                  }}
                >
                  <div
                    className="text-[#363E92] mb-2"
                    style={{ fontSize: '48px', fontFamily: 'Poppins' }}
                  >
                    {stat.value}
                  </div>
                  <p className="text-gray-700" style={{ fontSize: '18px' }}>
                    {stat.label}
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
        className="py-16 md:py-20 bg-gradient-to-br from-[#363E92] to-[#2d3278] text-white"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <h2 className="text-white mb-6" style={{ fontSize: 'clamp(24px, 4vw, 32px)' }}>
            Interested in a Pop-Up Store Partnership?
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto" style={{ fontSize: '18px' }}>
            Join us in bringing innovative 3D printed products to customers across Malaysia.
          </p>
          <Button
            onClick={() => onNavigate('contact')}
            className="bg-white text-[#363E92] hover:bg-gray-100 hover:scale-105 transition-all duration-200"
            style={{
              padding: '16px 28px',
              fontSize: '18px',
              borderRadius: '12px',
            }}
          >
            Get in Touch
          </Button>
        </div>
      </motion.section>
    </div>
  );
}

"use client";

import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { X } from 'lucide-react';
import { ImageWithFallback } from './ui/ImageWithFallback';

interface PortfolioPageProps {
  onNavigate: (page: string) => void;
}

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  client: string;
  description: string;
  materials: string;
  quantity: string;
  leadTime: string;
}

export function PortfolioPage({ onNavigate }: PortfolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'Toys', 'Industrial', 'Sculptures', 'Booths'];

  const projects: Project[] = [
    {
      id: 1,
      title: 'Custom Action Figure Series',
      category: 'Toys',
      image: 'https://images.unsplash.com/photo-1740625942947-26caf3a16d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50ZWQlMjB0b3lzfGVufDF8fHx8MTc2MTYzNTM1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'Game Studio KL',
      description:
        'High-detail action figures for a popular gaming franchise. Each figure featured intricate details, movable joints, and custom paint finishes.',
      materials: 'High-detail resin, post-processed and painted',
      quantity: '300 units',
      leadTime: '3 weeks',
    },
    {
      id: 2,
      title: 'Precision Industrial Gears',
      category: 'Industrial',
      image: 'https://images.unsplash.com/photo-1758873263428-f4b2edb45fe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVjaXNpb24lMjBlbmdpbmVlcmluZyUyMHBhcnRzfGVufDF8fHx8MTc2MTYzNTM1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'ManufactureTech Industries',
      description:
        'Custom gear components for industrial machinery prototyping. Required tight tolerances and engineering-grade materials.',
      materials: 'Nylon (PA12), Carbon Fiber reinforced',
      quantity: '50 units',
      leadTime: '1.5 weeks',
    },
    {
      id: 3,
      title: 'Memorial Sculpture Commission',
      category: 'Sculptures',
      image: 'https://images.unsplash.com/photo-1717935500506-6e0f23277792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWd1cmluZSUyMHNjdWxwdHVyZXxlbnwxfHx8fDE3NjE2MzUzNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'City Council',
      description:
        'Large-scale decorative sculpture for public installation. Hand-finished with weather-resistant coating for outdoor display.',
      materials: 'PLA composite, UV-resistant coating',
      quantity: '1 unit (45cm height)',
      leadTime: '2 weeks',
    },
    {
      id: 4,
      title: 'Educational Toy Line',
      category: 'Toys',
      image: 'https://images.unsplash.com/photo-1740625942947-26caf3a16d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50ZWQlMjB0b3lzfGVufDF8fHx8MTc2MTYzNTM1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'EduPlay Malaysia',
      description:
        'STEM educational toys for primary school children. Non-toxic, child-safe materials with smooth edges and vibrant colors.',
      materials: 'Child-safe PLA, multi-color',
      quantity: '1,000 units',
      leadTime: '4 weeks',
    },
    {
      id: 5,
      title: 'Trade Show Booth Components',
      category: 'Booths',
      image: 'https://images.unsplash.com/photo-1759159091728-e2c87b9d9315?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwd29ya3Nob3AlMjBtYWNoaW5lc3xlbnwxfHx8fDE3NjE2MzUzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'TechExpo 2024',
      description:
        'Custom signage, display fixtures, and decorative elements for a technology trade show booth. Lightweight and easy to assemble.',
      materials: 'PETG, custom branded colors',
      quantity: '25 components',
      leadTime: '2 weeks',
    },
    {
      id: 6,
      title: 'Automotive Prototype Parts',
      category: 'Industrial',
      image: 'https://images.unsplash.com/photo-1758873263428-f4b2edb45fe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVjaXNpb24lMjBlbmdpbmVlcmluZyUyMHBhcnRzfGVufDF8fHx8MTc2MTYzNTM1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'AutoDesign Studio',
      description:
        'Functional prototypes for automotive interior components. Required precise dimensions and heat-resistant materials.',
      materials: 'ABS, high-temp resistant',
      quantity: '15 units',
      leadTime: '1 week',
    },
    {
      id: 7,
      title: 'Collectible Figurine Series',
      category: 'Sculptures',
      image: 'https://images.unsplash.com/photo-1717935500506-6e0f23277792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWd1cmluZSUyMHNjdWxwdHVyZXxlbnwxfHx8fDE3NjE2MzUzNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'Collector\'s Hub',
      description:
        'Limited edition collectible figurines with exceptional detail. Each piece numbered and individually packaged.',
      materials: 'Ultra-detail resin, hand-painted',
      quantity: '200 units (limited edition)',
      leadTime: '3 weeks',
    },
    {
      id: 8,
      title: 'Retail Display Props',
      category: 'Booths',
      image: 'https://images.unsplash.com/photo-1759159091728-e2c87b9d9315?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwd29ya3Nob3AlMjBtYWNoaW5lc3xlbnwxfHx8fDE3NjE2MzUzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'Fashion Boutique Chain',
      description:
        'Custom display mannequins and props for retail stores. Modern design with brand-specific aesthetics.',
      materials: 'PLA, custom finish',
      quantity: '40 pieces',
      leadTime: '2.5 weeks',
    },
    {
      id: 9,
      title: 'Drone Component Prototypes',
      category: 'Industrial',
      image: 'https://images.unsplash.com/photo-1758873263428-f4b2edb45fe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVjaXNpb24lMjBlbmdpbmVlcmluZyUyMHBhcnRzfGVufDF8fHx8MTc2MTYzNTM1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'Aerial Innovations',
      description:
        'Lightweight yet durable drone frame components for R&D testing. Required multiple iterations and material testing.',
      materials: 'Carbon fiber composite, TPU',
      quantity: '30 units',
      leadTime: '2 weeks',
    },
  ];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#363E92] to-[#2d3278] text-white py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 48px)', fontFamily: 'Poppins' }}>
            Our Portfolio
          </h1>
          <p style={{ fontSize: '20px' }} className="mt-4 max-w-3xl mx-auto opacity-90">
            Explore our completed projects across various industries and applications
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 border-b border-gray-200 sticky top-20 bg-white z-30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className={
                  selectedCategory === category
                    ? 'bg-[#363E92] text-white hover:bg-[#2d3278]'
                    : 'border-2 border-gray-300 text-gray-700 hover:border-[#363E92] hover:text-[#363E92]'
                }
                style={{ borderRadius: '12px' }}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Card
                key={project.id}
                className="group cursor-pointer border-0 overflow-hidden"
                style={{
                  borderRadius: '12px',
                  boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
                }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <div className="mb-1" style={{ fontSize: '12px' }}>
                        {project.category}
                      </div>
                      <h3 style={{ fontSize: '16px' }}>{project.title}</h3>
                    </div>
                  </div>
                  <div className="absolute inset-0 border-2 border-[#363E92] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4">
                  <div className="text-gray-500 mb-1" style={{ fontSize: '12px' }}>
                    {project.category}
                  </div>
                  <h3 className="mb-2" style={{ fontSize: '18px' }}>
                    {project.title}
                  </h3>
                  <p className="text-gray-600" style={{ fontSize: '14px' }}>
                    {project.client}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500" style={{ fontSize: '18px' }}>
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-[#363E92]" style={{ fontSize: '28px' }}>
                  {selectedProject.title}
                </DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <div className="rounded-xl overflow-hidden aspect-[16/9] mb-6">
                  <ImageWithFallback
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="mb-2" style={{ fontSize: '16px' }}>
                      Client
                    </h4>
                    <p className="text-gray-700" style={{ fontSize: '18px' }}>
                      {selectedProject.client}
                    </p>
                  </div>

                  <div>
                    <h4 className="mb-2" style={{ fontSize: '16px' }}>
                      Description
                    </h4>
                    <p className="text-gray-700" style={{ fontSize: '16px', lineHeight: '1.7' }}>
                      {selectedProject.description}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <Card className="p-4 bg-[#F5F5F5] border-0">
                      <h4 className="mb-2 text-gray-600" style={{ fontSize: '14px' }}>
                        Materials
                      </h4>
                      <p style={{ fontSize: '16px' }}>{selectedProject.materials}</p>
                    </Card>
                    <Card className="p-4 bg-[#F5F5F5] border-0">
                      <h4 className="mb-2 text-gray-600" style={{ fontSize: '14px' }}>
                        Quantity
                      </h4>
                      <p style={{ fontSize: '16px' }}>{selectedProject.quantity}</p>
                    </Card>
                    <Card className="p-4 bg-[#F5F5F5] border-0">
                      <h4 className="mb-2 text-gray-600" style={{ fontSize: '14px' }}>
                        Lead Time
                      </h4>
                      <p style={{ fontSize: '16px' }}>{selectedProject.leadTime}</p>
                    </Card>
                  </div>

                  <div className="pt-4">
                    <Button
                      onClick={() => {
                        setSelectedProject(null);
                        onNavigate('contact');
                      }}
                      className="bg-[#363E92] text-white hover:bg-[#2d3278] w-full md:w-auto"
                      style={{ borderRadius: '12px' }}
                    >
                      Start Similar Project
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-[#F5F5F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <h2 className="text-[#363E92] mb-6" style={{ fontSize: 'clamp(24px, 4vw, 32px)' }}>
            Have a Project in Mind?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto" style={{ fontSize: '18px' }}>
            Let's discuss how we can bring your vision to life with precision 3D printing.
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
      </section>
    </div>
  );
}

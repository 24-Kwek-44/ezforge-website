"use client";

import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import {
  CheckCircle,
  Clock,
  Award,
  Users,
  Box,
  Lightbulb,
  Palette,
  ShoppingCart,
  Star,
  ShoppingBag,
  Store,
  Package,
} from "lucide-react";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { motion, AnimatePresence } from "framer-motion";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeServiceIndex, setActiveServiceIndex] =
    useState(0);

  const services = [
    {
      icon: (
        <ShoppingBag className="text-[#363E92]" size={32} />
      ),
      title: "Toy Wholesale / Retail",
      description:
        "Malaysia's pioneer in 3D printed toys. Complete toy development from concept to distribution.",
      link: "services",
      isPioneer: true,
    },
    {
      icon: <Box className="text-[#363E92]" size={32} />,
      title: "Custom & Industrial Printing",
      description:
        "High-precision printing from prototypes to mass production with premium materials.",
      link: "services",
      isPioneer: false,
    },
    {
      icon: <Palette className="text-[#363E92]" size={32} />,
      title: "Sculptures & Product Mockup",
      description:
        "Detailed artistic creations, prototypes, and collectibles with exceptional finishing.",
      link: "services",
      isPioneer: false,
    },
    {
      icon: <Store className="text-[#363E92]" size={32} />,
      title: "Booth / Pop-up Shop",
      description:
        "Custom-designed booth components and display fixtures that are lightweight and eye-catching.",
      link: "services",
      isPioneer: false,
    },
    {
      icon: <Package className="text-[#363E92]" size={32} />,
      title: "Selling Filament",
      description:
        "Premium quality 3D printing filaments in various materials and colors for all your printing needs.",
      link: "services",
      isPioneer: false,
    },
  ];

  // Auto-rotate services every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveServiceIndex(
        (prev) => (prev + 1) % services.length,
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [services.length]);

  const portfolioItems = [
    {
      image:
        "https://images.unsplash.com/photo-1740625942947-26caf3a16d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50ZWQlMjB0b3lzfGVufDF8fHx8MTc2MTYzNTM1Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Custom Toy Series",
      category: "Toys",
    },
    {
      image:
        "https://images.unsplash.com/photo-1717935500506-6e0f23277792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWd1cmluZSUyMHNjdWxwdHVyZXxlbnwxfHx8fDE3NjE2MzUzNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Detailed Sculpture",
      category: "Sculpture",
    },
    {
      image:
        "https://images.unsplash.com/photo-1758873263428-f4b2edb45fe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVjaXNpb24lMjBlbmdpbmVlcmluZyUyMHBhcnRzfGVufDF8fHx8MTc2MTYzNTM1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Industrial Components",
      category: "Industrial",
    },
  ];

  const testimonials = [
    {
      quote:
        "EzForge delivered 300 custom figurines on schedule with impeccable detail — highly recommended.",
      author: "Ahmad Rahman",
      company: "Game Studio KL",
      rating: 5,
    },
    {
      quote:
        "Outstanding quality and service. They helped us prototype our new product line in record time.",
      author: "Sarah Tan",
      company: "InnoTech Malaysia",
      rating: 5,
    },
    {
      quote:
        "Professional team that understands both technical requirements and creative vision. Excellent work!",
      author: "David Lee",
      company: "Design House",
      rating: 5,
    },
  ];

  const features = [
    {
      icon: <Award className="text-[#363E92]" size={24} />,
      title: "Premium Quality",
      description: "Highest standards guaranteed",
    },
    {
      icon: <Clock className="text-[#363E92]" size={24} />,
      title: "Fast Turnaround",
      description: "24/7 production capability",
    },
    {
      icon: <Box className="text-[#363E92]" size={24} />,
      title: "Multiple Materials",
      description: "PLA, resin, PETG, ABS & more",
    },
    {
      icon: (
        <CheckCircle className="text-[#363E92]" size={24} />
      ),
      title: "Quality Control",
      description: "Every piece inspected",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[700px] md:h-[820px] overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1752614672115-adcf3e2596af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50ZXIlMjBtYW51ZmFjdHVyaW5nfGVufDF8fHx8MTc2MTYzNTM1NXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="3D Printing in action"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.5), rgba(54,62,146,0.4))",
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative h-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center">
          <div className="max-w-[680px]">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white mb-4"
              style={{
                fontSize: "clamp(36px, 5vw, 56px)",
                lineHeight: "1.2",
              }}
            >
              Bring Your Ideas to Life with Precision 3D
              Printing
            </motion.h1>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-white mb-8 opacity-90"
              style={{ fontSize: "18px" }}
            >
              Custom toys, sculptures and industrial parts —
              prototyping to mass production, locally made in
              Malaysia.
            </motion.p>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                onClick={() => onNavigate("contact")}
                className="bg-[#363E92] text-white hover:bg-[#2d3278] transition-all duration-200 hover:scale-105"
                style={{
                  padding: "16px 28px",
                  fontSize: "18px",
                  borderRadius: "12px",
                  boxShadow:
                    "0 8px 24px rgba(54, 62, 146, 0.3)",
                }}
              >
                Get a Quote
              </Button>
              <Button
                onClick={() => onNavigate("portfolio")}
                variant="outline"
                className="bg-white/10 text-white border-2 border-white hover:bg-white hover:text-[#363E92] backdrop-blur-sm transition-all duration-200 hover:scale-105"
                style={{
                  padding: "16px 28px",
                  fontSize: "18px",
                  borderRadius: "12px",
                }}
              >
                View Portfolio
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Metrics Strip */}
      <section className="bg-[#F5F5F5] py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <Users className="text-[#363E92]" size={40} />
                ),
                value: "500+",
                label: "Projects Completed",
              },
              {
                icon: (
                  <Star className="text-[#363E92]" size={40} />
                ),
                value: "99%",
                label: "Client Satisfaction",
              },
              {
                icon: (
                  <Clock className="text-[#363E92]" size={40} />
                ),
                value: "24/7",
                label: "Operation",
              },
            ].map((metric, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="text-center"
              >
                <div className="flex justify-center mb-3">
                  {metric.icon}
                </div>
                <div
                  className="mb-2"
                  style={{
                    fontSize: "36px",
                    fontFamily: "Poppins",
                  }}
                >
                  {metric.value}
                </div>
                <p className="text-gray-600">{metric.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[#363E92] mb-4"
              style={{ fontSize: "clamp(24px, 4vw, 36px)" }}
            >
              Our Services
            </motion.h2>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-600 max-w-2xl mx-auto"
            >
              From concept to completion, we provide
              comprehensive 3D printing solutions for all your
              needs.
            </motion.p>
          </div>

          {/* Services Horizontal Carousel with Center Focus */}
          <div className="relative overflow-hidden px-4">
            {/* Desktop Carousel */}
            <div className="relative h-[420px] flex items-center justify-center">
              <div className="flex items-center justify-center gap-4 relative w-full">
                {services.map((service, index) => {
                  // Calculate position relative to active index
                  const position =
                    (index -
                      activeServiceIndex +
                      services.length) %
                    services.length;

                  // Determine if card should be visible (center + 2 on each side)
                  const isVisible =
                    position <= 2 ||
                    position >= services.length - 2;

                  // Calculate actual position for layout (-2, -1, 0, 1, 2)
                  let layoutPosition = position;
                  if (position > services.length / 2) {
                    layoutPosition = position - services.length;
                  }

                  const isCenterCard = layoutPosition === 0;
                  const isNearCenter =
                    Math.abs(layoutPosition) === 1;
                  const isFarCard =
                    Math.abs(layoutPosition) === 2;

                  return (
                    <motion.div
                      key={index}
                      initial={false}
                      animate={{
                        x: `${layoutPosition * 320}px`,
                        scale: isCenterCard
                          ? 1
                          : isNearCenter
                            ? 0.85
                            : 0.7,
                        opacity: isCenterCard
                          ? 1
                          : isNearCenter
                            ? 0.6
                            : 0.3,
                        zIndex: isCenterCard
                          ? 50
                          : isNearCenter
                            ? 30
                            : 10,
                      }}
                      transition={{
                        duration: 0.5,
                        ease: "easeInOut",
                      }}
                      className="absolute"
                      style={{
                        width: "300px",
                        pointerEvents: isCenterCard
                          ? "auto"
                          : "none",
                      }}
                    >
                      <Card
                        className={`border-0 cursor-pointer transition-all duration-300 ${
                          isCenterCard
                            ? "bg-gradient-to-br from-[#363E92] to-[#2d3278] text-white"
                            : "bg-white"
                        }`}
                        style={{
                          borderRadius: "16px",
                          boxShadow: isCenterCard
                            ? "0 20px 40px rgba(54, 62, 146, 0.4)"
                            : "0 8px 20px rgba(0,0,0,0.1)",
                          height: "380px",
                        }}
                        onClick={() => {
                          if (isCenterCard) {
                            onNavigate(service.link);
                          } else {
                            setActiveServiceIndex(index);
                          }
                        }}
                      >
                        <div className="p-6 h-full flex flex-col">
                          <div className="mb-4 flex items-center gap-3">
                            <div
                              className={
                                isCenterCard
                                  ? "text-white"
                                  : "text-[#363E92]"
                              }
                            >
                              {service.icon}
                            </div>
                            {service.isPioneer && (
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded-full ${
                                  isCenterCard
                                    ? "bg-white text-[#363E92]"
                                    : "bg-[#363E92] text-white"
                                }`}
                                style={{ fontSize: "10px" }}
                              >
                                <Star
                                  size={10}
                                  className={
                                    isCenterCard
                                      ? "fill-[#363E92]"
                                      : "fill-white"
                                  }
                                />
                                Pioneer
                              </span>
                            )}
                          </div>
                          <h3
                            className={`mb-3 ${isCenterCard ? "text-white" : "text-[#363E92]"}`}
                            style={{ fontSize: "22px" }}
                          >
                            {service.title}
                          </h3>
                          <p
                            className={`mb-4 flex-grow ${
                              isCenterCard
                                ? "text-white/90"
                                : "text-gray-600"
                            }`}
                            style={{
                              fontSize: "16px",
                              lineHeight: "1.6",
                            }}
                          >
                            {service.description}
                          </p>
                          {isCenterCard && (
                            <button
                              className="text-white hover:underline self-start"
                              style={{ fontSize: "16px" }}
                            >
                              Learn more →
                            </button>
                          )}
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {services.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveServiceIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeServiceIndex === index
                      ? "w-8 bg-[#363E92]"
                      : "w-2 bg-gray-300"
                  }`}
                  aria-label={`Go to service ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-16 md:py-24 bg-[#F5F5F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2
              className="text-[#363E92] mb-4"
              style={{ fontSize: "clamp(24px, 4vw, 36px)" }}
            >
              Featured Projects
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore some of our recent work across various
              industries and applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolioItems.map((item, index) => (
              <div
                key={index}
                className="group cursor-pointer"
                onClick={() => onNavigate("portfolio")}
              >
                <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <div
                        className="mb-1"
                        style={{ fontSize: "14px" }}
                      >
                        {item.category}
                      </div>
                      <h3 style={{ fontSize: "20px" }}>
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <div className="absolute inset-0 border-2 border-[#363E92] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button
              onClick={() => onNavigate("portfolio")}
              variant="outline"
              className="border-2 border-[#363E92] text-[#363E92] hover:bg-[#363E92] hover:text-white"
            >
              View All Projects
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2
              className="text-[#363E92] mb-4"
              style={{ fontSize: "clamp(24px, 4vw, 36px)" }}
            >
              Why Choose EzForge
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Industry-leading quality and service that sets us
              apart from the competition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#F5F5F5] flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3
                  className="mb-2"
                  style={{ fontSize: "18px" }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-gray-600"
                  style={{ fontSize: "14px" }}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-[#F5F5F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2
              className="text-[#363E92] mb-4"
              style={{ fontSize: "clamp(24px, 4vw, 36px)" }}
            >
              What Our Clients Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Trusted by businesses across Malaysia for quality
              and reliability.
            </p>
          </div>

          <Carousel className="max-w-4xl mx-auto">
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <Card
                    className="p-8 border-0"
                    style={{
                      borderRadius: "12px",
                      boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                    }}
                  >
                    <div className="flex gap-1 mb-4 justify-center">
                      {[...Array(testimonial.rating)].map(
                        (_, i) => (
                          <Star
                            key={i}
                            className="text-yellow-400 fill-yellow-400"
                            size={20}
                          />
                        ),
                      )}
                    </div>
                    <p
                      className="text-gray-700 mb-6 text-center italic"
                      style={{ fontSize: "18px" }}
                    >
                      "{testimonial.quote}"
                    </p>
                    <div className="text-center">
                      <div style={{ fontSize: "16px" }}>
                        {testimonial.author}
                      </div>
                      <div
                        className="text-gray-500"
                        style={{ fontSize: "14px" }}
                      >
                        {testimonial.company}
                      </div>
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#363E92] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <h2
            className="text-white mb-4"
            style={{ fontSize: "clamp(24px, 4vw, 36px)" }}
          >
            Ready to Start Your Project?
          </h2>
          <p
            className="text-white/90 mb-8 max-w-2xl mx-auto"
            style={{ fontSize: "18px" }}
          >
            Contact us on WhatsApp or request a quote. Our team
            is ready to bring your ideas to life.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={() => {
                const message = encodeURIComponent(
                  "Hi EzForge, I have a project idea and would like a quote.",
                );
                window.open(
                  `https://wa.me/60123456789?text=${message}`,
                  "_blank",
                );
              }}
              className="bg-[#25D366] text-white hover:bg-[#1fb855] transition-all duration-200 hover:scale-105"
              style={{
                padding: "16px 28px",
                fontSize: "18px",
                borderRadius: "12px",
              }}
            >
              <ShoppingCart className="mr-2" size={20} />
              WhatsApp Us
            </Button>
            <Button
              onClick={() => onNavigate("contact")}
              variant="outline"
              className="bg-white text-[#363E92] border-2 border-white hover:bg-transparent hover:text-white"
              style={{
                padding: "16px 28px",
                fontSize: "18px",
                borderRadius: "12px",
              }}
            >
              Get a Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
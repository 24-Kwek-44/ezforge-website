import { Card } from "./ui/card";
import { Award, Users, Factory, Calendar } from "lucide-react";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { Button } from "./ui/button";

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const timeline = [
    { year: "2019", event: "EzForge founded in Kuala Lumpur" },
    {
      year: "2020",
      event: "Expanded to industrial-scale production",
    },
    {
      year: "2022",
      event: "Implemented advanced quality control systems",
    },
    {
      year: "2023",
      event: "Opened new manufacturing facility",
    },
    { year: "2024", event: "Reached 500+ completed projects" },
  ];

  const capabilities = [
    { name: "FDM Printers", count: "12+" },
    { name: "Resin Printers", count: "8+" },
    { name: "Material Types", count: "15+" },
    { name: "Max Build Volume", count: "500mm³" },
  ];

  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <section className="relative h-[400px] overflow-hidden">
        <ImageWithFallback
          src="https://images.pexels.com/photos/19835263/pexels-photo-19835263/free-photo-of-3d-printer-in-close-up.jpeg"
          alt="EzForge facility"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center text-white">
            <h1
              style={{
                fontSize: "clamp(36px, 5vw, 48px)",
                fontFamily: "Poppins",
              }}
            >
              About EzForge
            </h1>
            <p
              style={{ fontSize: "20px" }}
              className="mt-4 max-w-2xl mx-auto px-4"
            >
              Pioneering precision 3D printing solutions in
              Malaysia since 2019
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mx-auto">
            <h2
              className="text-[#363E92] mb-6"
              style={{ fontSize: "clamp(24px, 4vw, 36px)" }}
            >
              Our Story
            </h2>
            <div
              className="space-y-4 text-gray-700"
              style={{ fontSize: "18px", lineHeight: "1.7" }}
            >
              <p>
                Founded in 2019, EzForge began with a simple
                mission: to make high-quality 3D printing
                accessible to businesses and creators across
                Malaysia. What started as a small workshop with
                two printers has grown into a full-scale
                manufacturing facility with state-of-the-art
                equipment and a dedicated team of experts.
              </p>
              <p>
                Today, we serve a diverse range of industries —
                from toy manufacturers and artists to
                engineering firms and product designers. Our
                commitment to quality, precision, and customer
                satisfaction has helped us complete over 500
                projects and maintain a 99% client satisfaction
                rate.
              </p>
              <p>
                We maintain the highest standards in quality
                management through rigorous testing and
                inspection protocols. Our 24/7 production
                capability ensures fast turnaround times without
                compromising on quality, making us the trusted
                partner for projects of any scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-[#F5F5F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <h2
            className="text-[#363E92] mb-12 text-center"
            style={{ fontSize: "clamp(24px, 4vw, 36px)" }}
          >
            Our Journey
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#363E92]" />

              {timeline.map((item, index) => (
                <div
                  key={index}
                  className="relative mb-8 md:mb-12"
                >
                  <div
                    className={`md:flex ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-8`}
                  >
                    <div className="md:w-1/2">
                      {index % 2 === 0 && (
                        <Card
                          className="p-6 border-0"
                          style={{
                            borderRadius: "12px",
                            boxShadow:
                              "0 6px 18px rgba(0,0,0,0.08)",
                          }}
                        >
                          <div
                            className="text-[#363E92] mb-2"
                            style={{
                              fontSize: "24px",
                              fontFamily: "Poppins",
                            }}
                          >
                            {item.year}
                          </div>
                          <p style={{ fontSize: "16px" }}>
                            {item.event}
                          </p>
                        </Card>
                      )}
                    </div>
                    <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-[#363E92] rounded-full transform -translate-x-[7px] md:-translate-x-1/2" />
                    <div className="md:w-1/2">
                      {index % 2 !== 0 && (
                        <Card
                          className="p-6 border-0"
                          style={{
                            borderRadius: "12px",
                            boxShadow:
                              "0 6px 18px rgba(0,0,0,0.08)",
                          }}
                        >
                          <div
                            className="text-[#363E92] mb-2"
                            style={{
                              fontSize: "24px",
                              fontFamily: "Poppins",
                            }}
                          >
                            {item.year}
                          </div>
                          <p style={{ fontSize: "16px" }}>
                            {item.event}
                          </p>
                        </Card>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Capabilities */}
      <section className="py-16 md:py-24 bg-[#F5F5F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-4xl mx-auto">
            {/* Manufacturing Capability */}
            <div>
              <h2
                className="text-[#363E92] mb-8 text-center"
                style={{ fontSize: "clamp(24px, 4vw, 32px)" }}
              >
                Manufacturing Capability
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {capabilities.map((capability, index) => (
                  <Card
                    key={index}
                    className="p-6 border-0 text-center"
                    style={{
                      borderRadius: "12px",
                      boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                    }}
                  >
                    <div
                      className="text-[#363E92] mb-2"
                      style={{
                        fontSize: "32px",
                        fontFamily: "Poppins",
                      }}
                    >
                      {capability.count}
                    </div>
                    <p
                      className="text-gray-600"
                      style={{ fontSize: "14px" }}
                    >
                      {capability.name}
                    </p>
                  </Card>
                ))}
              </div>

              <div className="mt-6">
                <h4
                  className="mb-3"
                  style={{ fontSize: "18px" }}
                >
                  Materials Available:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "PLA",
                    "PETG",
                    "ABS",
                    "Resin",
                    "TPU",
                    "Nylon",
                    "Carbon Fiber",
                  ].map((material, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-white rounded-full text-gray-700"
                      style={{ fontSize: "14px" }}
                    >
                      {material}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-[#363E92]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <h2
            className="text-white mb-6"
            style={{ fontSize: "clamp(24px, 4vw, 32px)" }}
          >
            Visit Our Facility
          </h2>
          <p
            className="text-white/90 mb-8 max-w-2xl mx-auto"
            style={{ fontSize: "18px" }}
          >
            See our state-of-the-art manufacturing facility. Schedule a visit today.
          </p>
          <Button
            onClick={() => onNavigate("contact")}
            className="bg-white text-[#363E92] hover:bg-gray-100"
            style={{
              padding: "16px 28px",
              fontSize: "18px",
              borderRadius: "12px",
            }}
          >
            Contact Us
          </Button>
        </div>
      </section>
    </div>
  );
}
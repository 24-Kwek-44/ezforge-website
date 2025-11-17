"use client";

import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Mail, Phone, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.description) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Build detailed WhatsApp message
    const whatsappMessage = encodeURIComponent(
      `*Quote Request from ${formData.name}*\n\n` +
      `📧 Email: ${formData.email}\n` +
      `${formData.phone ? `📱 Phone: ${formData.phone}\n` : ''}` +
      `${formData.company ? `🏢 Company: ${formData.company}\n` : ''}` +
      `${formData.projectType ? `📦 Project Type: ${formData.projectType}\n` : ''}\n` +
      `📝 *Project Description:*\n${formData.description}`
    );

    // Open WhatsApp with the message
    window.open(`https://wa.me/60133603432?text=${whatsappMessage}`, '_blank');

    // Show success message
    toast.success('Redirecting to WhatsApp! Your quote request will be sent via WhatsApp.');

    // Reset form
    setTimeout(() => {
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        projectType: '',
        description: '',
      });
    }, 1000);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      'Hi EzForge, I have a project idea and would like a quote.'
    );
    window.open(`https://wa.me/60133603432?text=${message}`, '_blank');
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#363E92] to-[#2d3278] text-white py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 48px)', fontFamily: 'Poppins' }}>
            Get in Touch
          </h1>
          <p style={{ fontSize: '20px' }} className="mt-4 max-w-3xl mx-auto opacity-90">
            Ready to start your project? Contact us for a free quote and consultation
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-[#363E92] mb-6" style={{ fontSize: 'clamp(24px, 4vw, 32px)' }}>
                Request a Quote
              </h2>
              <Card
                className="p-8 border-0"
                style={{
                  borderRadius: '12px',
                  boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
                }}
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" style={{ fontSize: '14px' }}>
                      Name *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                      required
                      className="mt-2"
                      style={{
                        height: '56px',
                        borderRadius: '8px',
                        border: '1px solid #E6E6E6',
                      }}
                    />
                  </div>

                  <div>
                    <Label htmlFor="company" style={{ fontSize: '14px' }}>
                      Company
                    </Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Your company name"
                      className="mt-2"
                      style={{
                        height: '56px',
                        borderRadius: '8px',
                        border: '1px solid #E6E6E6',
                      }}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="email" style={{ fontSize: '14px' }}>
                        Email *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        required
                        className="mt-2"
                        style={{
                          height: '56px',
                          borderRadius: '8px',
                          border: '1px solid #E6E6E6',
                        }}
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" style={{ fontSize: '14px' }}>
                        Phone
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+60 12-345 6789"
                        className="mt-2"
                        style={{
                          height: '56px',
                          borderRadius: '8px',
                          border: '1px solid #E6E6E6',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="projectType" style={{ fontSize: '14px' }}>
                      Project Type
                    </Label>
                    <Select
                      value={formData.projectType}
                      onValueChange={(value) => setFormData({ ...formData, projectType: value })}
                    >
                      <SelectTrigger
                        className="mt-2"
                        style={{
                          height: '56px',
                          borderRadius: '8px',
                          border: '1px solid #E6E6E6',
                        }}
                      >
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="toys">Toy Wholesale / Retail Products</SelectItem>
                        <SelectItem value="custom-industrial">Custom 3D Printing & Industrial Production</SelectItem>
                        <SelectItem value="sculptures">Sculptures & Product Mockup</SelectItem>
                        <SelectItem value="booths">Booth / Pop-up Shop</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="description" style={{ fontSize: '14px' }}>
                      Project Description *
                    </Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Tell us about your project, including quantity, timeline, and any specific requirements..."
                      required
                      rows={5}
                      className="mt-2"
                      style={{
                        borderRadius: '8px',
                        border: '1px solid #E6E6E6',
                      }}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#25D366] text-white hover:bg-[#1fb855] hover:scale-105 transition-all duration-200"
                    style={{
                      height: '56px',
                      borderRadius: '12px',
                      fontSize: '18px',
                    }}
                  >
                    <MessageCircle size={20} className="mr-2" />
                    Send via WhatsApp
                  </Button>

                  <p className="text-gray-500 text-center" style={{ fontSize: '14px' }}>
                    You'll be redirected to WhatsApp to send your quote request
                  </p>
                </form>
              </Card>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-[#363E92] mb-6" style={{ fontSize: 'clamp(24px, 4vw, 32px)' }}>
                Contact Information
              </h2>

              <div className="space-y-6">
                {/* WhatsApp Quick Contact */}
                <Card
                  className="p-6 border-0 cursor-pointer hover:shadow-xl transition-all duration-300"
                  style={{
                    borderRadius: '12px',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
                    background: 'linear-gradient(135deg, #25D366 0%, #1fb855 100%)',
                  }}
                  onClick={handleWhatsAppClick}
                >
                  <div className="flex items-center gap-4 text-white">
                    <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                      <MessageCircle size={28} />
                    </div>
                    <div>
                      <h3 className="mb-1" style={{ fontSize: '20px' }}>
                        WhatsApp Us
                      </h3>
                      <p className="opacity-90" style={{ fontSize: '16px' }}>
                        Get instant response on WhatsApp
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Other Contact Details */}
                <Card
                  className="p-6 border-0"
                  style={{
                    borderRadius: '12px',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
                  }}
                >
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#363E92]/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="text-[#363E92]" size={20} />
                      </div>
                      <div>
                        <h4 className="mb-1" style={{ fontSize: '16px' }}>
                          Email
                        </h4>
                        <a
                          href="mailto:info@ezforge.my"
                          className="text-gray-700 hover:text-[#363E92] transition-colors"
                          style={{ fontSize: '16px' }}
                        >
                          ezforge21@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#363E92]/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="text-[#363E92]" size={20} />
                      </div>
                      <div>
                        <h4 className="mb-1" style={{ fontSize: '16px' }}>
                          Phone
                        </h4>
                        <a
                          href="tel:+60133603432"
                          className="text-gray-700 hover:text-[#363E92] transition-colors"
                          style={{ fontSize: '16px' }}
                        >
                          +60 13-360 3432
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#363E92]/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="text-[#363E92]" size={20} />
                      </div>
                      <div>
                        <h4 className="mb-1" style={{ fontSize: '16px' }}>
                          Address
                        </h4>
                        <p className="text-gray-700" style={{ fontSize: '16px' }}>
                          Sungai Long, 43000 Kajang
                          <br />
                          Malaysia
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#363E92]/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="text-[#363E92]" size={20} />
                      </div>
                      <div>
                        <h4 className="mb-1" style={{ fontSize: '16px' }}>
                          Business Hours
                        </h4>
                        <p className="text-gray-700" style={{ fontSize: '16px' }}>
                          Monday - Friday: 9:00 AM - 6:00 PM
                          <br />
                          Saturday: 9:00 AM - 2:00 PM
                          <br />
                          Sunday: Closed
                        </p>
                        <p className="text-[#363E92] mt-2" style={{ fontSize: '14px' }}>
                          Production runs 24/7
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Map Placeholder */}
                <Card
                  className="overflow-hidden border-0"
                  style={{
                    borderRadius: '12px',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
                  }}
                >
                  <div className="aspect-video bg-gray-200 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="mx-auto mb-2 text-gray-400" size={40} />
                      <p className="text-gray-600" style={{ fontSize: '16px' }}>
                        Map Location
                      </p>
                      <a
                        href="https://maps.google.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#363E92] hover:underline mt-2 inline-block"
                        style={{ fontSize: '14px' }}
                      >
                        Open in Google Maps →
                      </a>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ / Additional Info */}
      <section className="py-16 md:py-20 bg-[#F5F5F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2 className="text-[#363E92] mb-4" style={{ fontSize: 'clamp(24px, 4vw, 32px)' }}>
              What Happens Next?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card
              className="p-6 text-center border-0"
              style={{
                borderRadius: '12px',
                boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
              }}
            >
              <div
                className="w-12 h-12 rounded-full bg-[#363E92] text-white flex items-center justify-center mx-auto mb-4"
                style={{ fontSize: '24px', fontFamily: 'Poppins' }}
              >
                1
              </div>
              <h3 className="mb-2" style={{ fontSize: '18px' }}>
                We Review Your Request
              </h3>
              <p className="text-gray-600" style={{ fontSize: '14px' }}>
                Our team analyzes your requirements within 24 hours
              </p>
            </Card>

            <Card
              className="p-6 text-center border-0"
              style={{
                borderRadius: '12px',
                boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
              }}
            >
              <div
                className="w-12 h-12 rounded-full bg-[#363E92] text-white flex items-center justify-center mx-auto mb-4"
                style={{ fontSize: '24px', fontFamily: 'Poppins' }}
              >
                2
              </div>
              <h3 className="mb-2" style={{ fontSize: '18px' }}>
                Receive Detailed Quote
              </h3>
              <p className="text-gray-600" style={{ fontSize: '14px' }}>
                Get pricing, timeline, and technical recommendations
              </p>
            </Card>

            <Card
              className="p-6 text-center border-0"
              style={{
                borderRadius: '12px',
                boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
              }}
            >
              <div
                className="w-12 h-12 rounded-full bg-[#363E92] text-white flex items-center justify-center mx-auto mb-4"
                style={{ fontSize: '24px', fontFamily: 'Poppins' }}
              >
                3
              </div>
              <h3 className="mb-2" style={{ fontSize: '18px' }}>
                Start Production
              </h3>
              <p className="text-gray-600" style={{ fontSize: '14px' }}>
                Upon approval, we begin manufacturing your project
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

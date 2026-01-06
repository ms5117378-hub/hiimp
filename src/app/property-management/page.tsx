'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/glass/glass-card';
import { GlassButton } from '@/components/glass/glass-button';
import { Settings, Shield, CheckCircle, Users, TrendingUp, ArrowRight, Award, Building2, Phone, MapPin } from 'lucide-react';
import portfolio from '@/data/portfolio.json';
import testimonials from '@/data/testimonials.json';
import Image from 'next/image';
import Link from 'next/link';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function PropertyManagementPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-violet-500/10 via-accent/5 to-primary/20">
        <div className="absolute inset-0 bg-cover bg-center bg-fixed" style={{ backgroundImage: 'url(/images/hero-bg.png)' }}>
          <div className="absolute inset-0 glass-overlay" />
        </div>

        <div className="relative container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center"
          >
            <div className="inline-flex items-center space-x-3 bg-violet-500/10 border border-violet-500/30 rounded-full px-6 py-3 mb-8">
              <Settings className="w-6 h-6 text-violet-600" />
              <span className="text-sm font-medium text-violet-600">Operational Excellence</span>
            </div>

            <h1 className="hero-title text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-gradient">Operational Excellence</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Professional property management with deep expertise in compliance, tenant satisfaction, and financial reporting.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <GlassButton size="lg" className="hover:scale-105 transition-transform">
                Manage Properties
                <ArrowRight className="w-5 h-5 ml-2" />
              </GlassButton>
              <Link href="/contact">
                <GlassButton variant="outline" size="lg" className="hover:scale-105 transition-transform">
                  Partner with Us
                  <ArrowRight className="w-5 h-5 ml-2" />
                </GlassButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="absolute top-0 right-0 -translate-y-16 z-10 opacity-50">
          <div className="glassy-ribbon"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {[
              { icon: <Building2 className="w-10 h-10" />, value: '2.5M', label: 'Managed Sq Ft' },
              { icon: <Users className="w-10 h-10" />, value: '98%', label: 'Occupancy Rate' },
              { icon: <Award className="w-10 h-10" />, value: '50+', label: 'Managed Properties' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className="text-center relative">
                  <div className="text-violet-600 mb-3 flex justify-center">{stat.icon}</div>
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Compliance & Reliability */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Compliance & Reliability</h2>
            <p className="text-muted-foreground mb-8 text-center max-w-2xl mx-auto">
              Expert in LIHTC, government programs, and regulatory compliance across all managed properties
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: 'LIHTC Compliance Management', description: 'Full-service compliance ensuring all requirements are met and maintained', icon: <Shield className="w-8 h-8" /> },
                { title: 'Government Program Expertise', description: 'Deep expertise in HUD, HOME, and other federal programs', icon: <CheckCircle className="w-8 h-8" /> },
                { title: 'Financial Reporting & Audits', description: 'Monthly financial statements and annual audits for all properties', icon: <TrendingUp className="w-8 h-8" /> },
                { title: 'Tenant Relations & Retention', description: 'Proactive engagement and services that maximize tenant satisfaction', icon: <Users className="w-8 h-8" /> },
                { title: 'Maintenance & Operations', description: '24/7 maintenance response and preventive maintenance programs', icon: <Building2 className="w-8 h-8" /> },
                { title: 'Security & Risk Management', description: 'Comprehensive security protocols and risk mitigation strategies', icon: <Award className="w-8 h-8" /> }
              ].map((item, index) => (
                <GlassCard key={index} hover>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-violet-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Managed Properties */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Managed Properties</h2>
            <p className="text-muted-foreground">Properties under professional management by HIG Companies</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {portfolio.propertyManagement.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard hover className="h-full">
                  <div className="relative mb-4 overflow-hidden rounded-lg">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-t from-violet-900/20 to-transparent opacity-0"></div>
                    <div className="absolute top-4 right-4 z-10">
                      <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-violet-500 text-white shadow-lg border-2 border-white/30">
                        <Shield className="w-4 h-4 mr-1" />
                        Professionally Managed
                      </span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{project.location}</p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center space-x-2">
                      <Building2 className="w-4 h-4" />
                      <span>{project.sqft} sq ft</span>
                    </div>
                    <span className="bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-xs font-medium border-2 border-violet-300/30">
                      {project.type}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-violet-600">
                      <CheckCircle className="w-4 h-4" />
                      <span>LIHTC Compliant</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-violet-600">
                      <TrendingUp className="w-4 h-4" />
                      <span>98% Occupancy Rate</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border/20">
                    <GlassButton variant="outline" className="w-full group-hover:bg-violet-500/10">
                      View Property Details
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </GlassButton>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Property Management Services</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Residential Management',
                  description: 'Comprehensive services for multi-family properties',
                  features: ['Tenant Screening', 'Lease Administration', 'Maintenance Coordination', 'Financial Reporting']
                },
                {
                  title: 'Commercial Management',
                  description: 'Full-service management for office and retail properties',
                  features: ['Common Area Maintenance', 'Vendor Management', 'Security Services', 'Expense Tracking']
                },
                {
                  title: 'LIHTC Compliance',
                  description: 'Specialized management for affordable housing properties',
                  features: ['Annual Compliance Audits', 'HUD Reporting', 'Income Certification', 'Recertification Support']
                }
              ].map((service, index) => (
                <GlassCard key={index} hover>
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-violet-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-8 h-8 text-violet-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                  </div>
                  <div className="border-t border-border/20 pt-4">
                    <ul className="space-y-2 text-sm">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start space-x-3">
                          <CheckCircle className="w-4 h-4 text-violet-600 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold mb-8 text-center">What Property Owners Say</h2>
            <p className="text-muted-foreground mb-8 text-center">Trusted by property owners and partners nationwide</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.propertyManagement.map((testimonial, index) => (
                <GlassCard key={index}>
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-violet-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-8 h-8 text-violet-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-lg italic text-muted-foreground mb-4">
                        "{testimonial.testimonial}"
                      </p>
                      <div className="space-y-2">
                        <div className="font-semibold text-xl">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                      </div>
                      {testimonial.verified && (
                        <div className="mt-2">
                          <span className="inline-flex items-center text-xs text-violet-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Verified Property Owner
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-violet-500/10 via-accent/5 to-primary/20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <GlassCard>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-violet-500/10 rounded-full flex items-center justify-center">
                  <Phone className="w-8 h-8 text-violet-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Ready to Optimize Your Properties?</h2>
              </div>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Let HIG Companies handle your property management so you can focus on what matters most.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <GlassButton size="lg" className="hover:scale-105 transition-transform">
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </GlassButton>
                </Link>
                <Link href="/">
                  <GlassButton variant="outline" size="lg" className="hover:scale-105 transition-transform">
                    <ArrowRight className="w-5 h-5 ml-2" />
                    View Other Divisions
                  </GlassButton>
                </Link>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

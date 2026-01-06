'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/glass/glass-card';
import { GlassButton } from '@/components/glass/glass-button';
import { Home, Users, Target, CheckCircle, Award, TrendingUp, ArrowRight, Heart, Shield, FileText } from 'lucide-react';
import portfolio from '@/data/portfolio.json';
import testimonials from '@/data/testimonials.json';
import Image from 'next/image';
import Link from 'next/link';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function AffordableHousingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-emerald-500/10 via-accent/5 to-emerald-500/20">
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
            <div className="inline-flex items-center space-x-3 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-6 py-3 mb-8">
              <Home className="w-5 h-5 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-600">Mission-Driven Development</span>
            </div>

            <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="text-gradient">Building Stronger</span>
              <br />
              <span className="text-foreground">Communities</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Transforming lives through quality affordable housing that creates sustainable communities and long-term value for all stakeholders.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <GlassButton size="lg" className="hover:scale-105 transition-transform">
                View Portfolio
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
            className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto"
          >
            {[
              { icon: <Building2 className="w-10 h-10" />, value: '48', label: 'Affordable Housing Units' },
              { icon: <Users className="w-10 h-10" />, value: '15K+', label: 'Families Served' },
              { icon: <Award className="w-10 h-10" />, value: '98%', label: 'Tenant Satisfaction' },
              { icon: <TrendingUp className="w-10 h-10" />, value: '$1.2B', label: 'Total Investment' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className="text-center relative">
                  <div className="text-emerald-600 mb-3 flex justify-center">{stat.icon}</div>
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Our Mission</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Create thriving communities through thoughtfully designed, well-managed, affordable housing that delivers exceptional quality of life.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Quality Housing for All',
                  description: 'Every resident deserves a safe, comfortable, and affordable home',
                  icon: <Shield className="w-12 h-12" />
                },
                {
                  title: 'Community-Centered Approach',
                  description: 'Working with local stakeholders to create positive community impact',
                  icon: <Users className="w-12 h-12" />
                },
                {
                  title: 'Sustainable Development',
                  description: 'Building for the future with environmentally responsible practices',
                  icon: <TrendingUp className="w-12 h-12" />
                }
              ].map((item, index) => (
                <GlassCard key={index} hover className="text-center">
                  <div className="text-emerald-600 mb-4 flex justify-center">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Affordable Housing Portfolio</h2>
            <p className="text-muted-foreground">Creating homes and communities across California</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {portfolio.affordableHousing.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard hover className="h-full group">
                  <div className="relative mb-4 overflow-hidden rounded-lg">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute bottom-4 left-4 z-10">
                      <span className="flex items-center space-x-2 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium border border-white/20 shadow-lg">
                        <Target className="w-3 h-3" />
                        <span>{project.units} Units</span>
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{project.location}</span>
                    </div>
                    <span>{project.year}</span>
                  </div>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-emerald-600">
                      <CheckCircle className="w-4 h-4" />
                      <span>LIHTC Eligible</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-emerald-600">
                      <Award className="w-4 h-4" />
                      <span>Quality Construction</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border/20">
                    <GlassButton variant="outline" className="w-full group-hover:bg-emerald-500/10">
                      View Project Details
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </GlassButton>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LIHTC Expertise */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto"
          >
            <GlassCard>
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-10 h-10 text-emerald-600" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">LIHTC Expertise</h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                  Our team has deep experience in Low-Income Housing Tax Credit development and management
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { title: 'Tax Credit Allocation', description: 'Maximizing credits to reduce project costs and improve feasibility', icon: <TrendingUp className="w-8 h-8 text-emerald-600" /> },
                  { title: 'Compliance Management', description: 'Full-service compliance ensuring all requirements are met and maintained', icon: <CheckCircle className="w-8 h-8 text-emerald-600" /> },
                  { title: 'Financial Structuring', description: 'Expert financial modeling to optimize returns for all stakeholders', icon: <FileText className="w-8 h-8 text-emerald-600" /> },
                  { title: 'Long-Term Asset Management', description: 'Strategies for sustainable operations and property preservation', icon: <Shield className="w-8 h-8 text-emerald-600" /> }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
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
            className="max-w-6xl mx-auto"
          >
            <h2 className="text-3xl font-bold mb-8 text-center">What Our Partners Say</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  name: 'Maria Rodriguez',
                  role: 'Executive Director',
                  company: 'San Francisco Housing Authority',
                  testimonial: 'HIG Companies has been an exceptional partner. Their commitment to quality housing and community development aligns perfectly with our mission to serve families in need.',
                  verified: true
                },
                {
                  name: 'James Chen',
                  role: 'Property Manager',
                  company: 'Community Solutions LLC',
                  testimonial: 'HIG Companies manages our properties with exceptional care and attention to detail. Their responsive maintenance team ensures our tenants have safe, well-maintained homes to live in.',
                  verified: true
                }
              ].map((testimonial, index) => (
                <GlassCard key={index}>
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-8 h-8 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-lg italic text-muted-foreground mb-4 leading-relaxed">"{testimonial.testimonial}"</p>
                      <div className="space-y-2">
                        <div className="font-semibold text-xl">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                      </div>
                      {testimonial.verified && (
                        <span className="inline-flex items-center text-xs text-emerald-600">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Verified Partner
                        </span>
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
      <section className="py-20 bg-gradient-to-br from-emerald-500/10 via-accent/5 to-primary/20">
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
                <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-emerald-600" />
                </div>
                <h2 className="text-3xl font-bold">Building Community Together</h2>
              </div>
              <p className="text-xl text-muted-foreground mb-8">
                Interested in developing affordable housing? Let's create homes that strengthen communities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <GlassButton size="lg" className="hover:scale-105 transition-transform">
                    Discuss Your Project
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </GlassButton>
                </Link>
                <Link href="/">
                  <GlassButton variant="outline" size="lg" className="hover:scale-105 transition-transform">
                    View All Divisions
                    <ArrowRight className="w-5 h-5 ml-2" />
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

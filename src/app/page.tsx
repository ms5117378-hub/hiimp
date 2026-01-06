'use client';

/* Updated Jan 6, 2025 - Debug mode */

import Link from 'next/link';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/glass/glass-card';
import { GlassButton } from '@/components/glass/glass-button';
import { Building2, Home, Settings, ArrowRight, TrendingUp, Calendar, DollarSign, CheckCircle, Users, Award, Target } from 'lucide-react';
import portfolio from '@/data/portfolio.json';
import testimonials from '@/data/testimonials.json';

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: 'url(/images/hero-bg.png)' }}
        >
          <div className="absolute inset-0 glass-overlay" />
        </div>

        <div className="relative container mx-auto px-4 md:px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6"
            >
              <Award className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">30+ Years of Excellence</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-gradient">Built for Growth.</span>
              <br />
              <span className="text-foreground">Driven by Results.</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Premier real estate development and management firm specializing in hotel investments, affordable housing, and property management excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#hotel-development" className="hover:scale-105 transition-transform">
                <GlassButton size="lg">
                  Explore Our Divisions
                  <ArrowRight className="w-5 h-5 ml-2" />
                </GlassButton>
              </Link>
              <Link href="/contact" className="hover:scale-105 transition-transform">
                <GlassButton variant="outline" size="lg">
                  Contact Us
                </GlassButton>
              </Link>
            </div>
          </motion.div>

          {/* Trinity Navigation Cards */}
          <motion.div
            variants={staggerChildren}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-6xl mx-auto"
          >
            {[
              {
                icon: <Building2 className="w-12 h-12" />,
                title: 'Hotel Development',
                description: 'Luxury hospitality investments with exceptional ROI',
                href: '#hotel-development',
                gradient: 'from-blue-500/20 to-cyan-500/20'
              },
              {
                icon: <Home className="w-12 h-12" />,
                title: 'Affordable Housing',
                description: 'Mission-driven community development',
                href: '#affordable-housing',
                gradient: 'from-emerald-500/20 to-teal-500/20'
              },
              {
                icon: <Settings className="w-12 h-12" />,
                title: 'Property Management',
                description: 'Operational excellence & compliance',
                href: '#property-management',
                gradient: 'from-violet-500/20 to-purple-500/20'
              }
            ].map((card, index) => (
              <motion.div
                key={card.href}
                variants={fadeInUp}
                className="h-full"
              >
                <a href={card.href} className="block h-full">
                  <GlassCard hover className={`h-full bg-gradient-to-br ${card.gradient} hover:scale-105 transition-all duration-300`}>
                    <div className="text-primary mb-4">{card.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                    <p className="text-muted-foreground mb-4">{card.description}</p>
                    <div className="flex items-center text-primary font-medium">
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </GlassCard>
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {[
              { icon: <Building2 className="w-8 h-8" />, value: '52+', label: 'Projects Completed' },
              { icon: <Calendar className="w-8 h-8" />, value: '30+', label: 'Years Experience' },
              { icon: <DollarSign className="w-8 h-8" />, value: '$250M', label: 'Portfolio Value' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className="text-center hover:scale-105">
                  <div className="text-primary mb-3 flex justify-center">{stat.icon}</div>
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Hotel Development Section */}
      <section id="hotel-development" className="py-20 scroll-mt-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-4">
              <Building2 className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">Hotel Development</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Luxury Hospitality Investments</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              ROI-focused hotel development with luxury amenities and strategic positioning
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {portfolio.hotelDevelopment.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard hover className="h-full overflow-hidden">
                  <div className="relative mb-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="absolute top-2 right-2">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        project.status === 'completed'
                          ? 'bg-green-500/20 text-green-700'
                          : 'bg-yellow-500/20 text-yellow-700'
                      }`}>
                        {project.status === 'completed' ? 'Completed' : 'In Progress'}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{project.location}</p>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="space-y-2 mb-4">
                    {project.features.slice(0, 2).map((feature, i) => (
                      <div key={i} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-primary mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-border">
                    <GlassButton variant="outline" className="w-full">
                      View Project Details
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </GlassButton>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto mt-12"
          >
            <GlassCard>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-lg italic text-muted-foreground mb-4">
                    "{testimonials.hotelDevelopment[0].testimonial}"
                  </p>
                  <div>
                    <div className="font-semibold">{testimonials.hotelDevelopment[0].name}</div>
                    <div className="text-sm text-muted-foreground">{testimonials.hotelDevelopment[0].role}</div>
                    <div className="text-sm text-muted-foreground">{testimonials.hotelDevelopment[0].company}</div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Affordable Housing Section */}
      <section id="affordable-housing" className="py-20 bg-accent/5 scroll-mt-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-4">
              <Home className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-600">Affordable Housing</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Building Stronger Communities</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Mission-driven affordable housing development with a focus on quality and accessibility
            </p>
          </motion.div>

          {/* Mission Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto"
          >
            {[
              { icon: <Target className="w-8 h-8" />, title: 'Mission-Driven', description: 'Community-focused development that addresses real needs' },
              { icon: <CheckCircle className="w-8 h-8" />, title: 'LIHTC Expert', description: 'Deep expertise in Low-Income Housing Tax Credits' },
              { icon: <Award className="w-8 h-8" />, title: 'Quality First', description: 'High-quality construction and sustainable design' }
            ].map((item, index) => (
              <GlassCard key={index} hover className="text-center">
                <div className="text-primary mb-3 flex justify-center">{item.icon}</div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </GlassCard>
            ))}
          </motion.div>

          {/* Portfolio Grid with Filter */}
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap gap-4 justify-center mb-8">
              {['All', 'Completed', 'In Progress'].map((filter) => (
                <GlassButton
                  key={filter}
                  variant={filter === 'All' ? 'default' : 'outline'}
                  size="sm"
                >
                  {filter}
                </GlassButton>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {portfolio.affordableHousing.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <GlassCard hover className="h-full">
                    <div className="relative mb-4">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-40 object-cover rounded-lg"
                      />
                      <div className="absolute top-2 right-2">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          project.status === 'completed'
                            ? 'bg-green-500/20 text-green-700'
                            : 'bg-yellow-500/20 text-yellow-700'
                        }`}>
                          {project.status === 'completed' ? 'Completed' : 'In Progress'}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold mb-1">{project.title}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{project.location}</p>
                    <div className="flex items-center justify-between text-sm mb-3">
                      <span className="text-muted-foreground">{project.units} Units</span>
                      <span className="text-muted-foreground">{project.year}</span>
                    </div>
                    <GlassButton variant="outline" size="sm" className="w-full">
                      View Details
                    </GlassButton>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Property Management Section */}
      <section id="property-management" className="py-20 scroll-mt-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center space-x-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-2 mb-4">
              <Settings className="w-4 h-4 text-violet-600" />
              <span className="text-sm font-medium text-violet-600">Property Management</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Operational Excellence</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional property management with a focus on compliance and tenant satisfaction
            </p>
          </motion.div>

          {/* Compliance & Reliability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto mb-12"
          >
            <GlassCard>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Compliance & Reliability</h3>
                <p className="text-muted-foreground">
                  Expert in LIHTC, government programs, and regulatory compliance
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  'LIHTC Compliance Management',
                  'Government Program Expertise',
                  'Financial Reporting & Audits',
                  'Tenant Relations & Retention',
                  'Maintenance & Operations',
                  'Security & Risk Management'
                ].map((service, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Portfolio */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {portfolio.propertyManagement.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard hover className="h-full">
                  <div className="relative mb-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{project.location}</p>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className="text-muted-foreground">{project.sqft} sq ft</span>
                    <span className="text-muted-foreground">{project.type}</span>
                  </div>
                  <GlassButton variant="outline" className="w-full">
                    View Property
                  </GlassButton>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Testimonials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mt-12"
          >
            {testimonials.propertyManagement.map((testimonial, index) => (
              <GlassCard key={testimonial.id}>
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm italic text-muted-foreground mb-3">
                      "{testimonial.testimonial}"
                    </p>
                    <div>
                      <div className="font-semibold text-sm">{testimonial.name}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.company}</div>
                    </div>
                    {testimonial.verified && (
                      <div className="mt-2">
                        <span className="inline-flex items-center text-xs text-primary">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Verified Partner
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </GlassCard>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <GlassCard>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Build Something Great Together?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's discuss how HIG Companies can help you achieve your real estate goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/#hotel-development" className="hover:scale-105 transition-transform">
                  <GlassButton size="lg">
                    Explore Our Divisions
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </GlassButton>
                </Link>
                <Link href="/contact" className="hover:scale-105 transition-transform">
                  <GlassButton variant="outline" size="lg">
                    Contact Us Today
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


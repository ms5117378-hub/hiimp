'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/glass/glass-card';
import { GlassButton } from '@/components/glass/glass-button';
import { Building2, TrendingUp, Calendar, DollarSign, CheckCircle, Users, Award, ArrowRight, Star, MapPin, Phone } from 'lucide-react';
import portfolio from '@/data/portfolio.json';
import testimonials from '@/data/testimonials.json';
import Image from 'next/image';
import Link from 'next/link';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function HotelDevelopmentPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-blue-500/10 via-accent/5 to-primary/20">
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
            <div className="inline-flex items-center space-x-3 bg-blue-500/20 border border-blue-500/30 rounded-full px-6 py-3 mb-8">
              <Building2 className="w-6 h-6 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">Luxury Hospitality Investments</span>
            </div>

            <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="text-gradient">Redefining Hospitality</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              ROI-focused hotel development with luxury amenities, strategic positioning, and exceptional guest experiences that deliver measurable returns.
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
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {[
              { icon: <Building2 className="w-10 h-10" />, value: '$850M', label: 'Total Investment' },
              { icon: <Star className="w-10 h-10" />, value: '12', label: 'Luxury Properties' },
              { icon: <Calendar className="w-10 h-10" />, value: '30+', label: 'Years Experience' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className="text-center relative">
                  <div className="text-blue-600 mb-3 flex justify-center">{stat.icon}</div>
                  <div className="text-5xl md:text-6xl font-bold text-gradient mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
            <p className="text-muted-foreground">Showcasing our latest luxury hotel developments</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {portfolio.hotelDevelopment.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard hover className="h-full overflow-hidden group">
                  <div className="relative mb-4 overflow-hidden rounded-lg">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`inline-flex items-center px-4 py-2 rounded-full text-xs font-medium border-2 shadow-lg ${
                        project.status === 'completed'
                          ? 'bg-green-500/20 text-green-700 border-green-500/30'
                          : 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30'
                      }`}>
                        {project.status === 'completed' ? 'Completed' : 'In Progress'}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{project.year}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-blue-600">
                      <CheckCircle className="w-5 h-5" />
                      <span>{project.rooms} Rooms</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-blue-600">
                      <DollarSign className="w-5 h-5" />
                      <span>{project.investment}</span>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <div key={i} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-border/20">
                    <GlassButton variant="outline" className="w-full group-hover:bg-blue-500/10">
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

      {/* Our Approach */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Our Approach to Hotel Development</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'ROI-Focused Strategy',
                  description: 'Every development decision driven by financial returns and market analysis',
                  icon: <TrendingUp className="w-12 h-12 text-blue-600" />
                },
                {
                  title: 'Strategic Locations',
                  description: 'Prime sites in high-demand urban and destination markets',
                  icon: <MapPin className="w-12 h-12 text-blue-600" />
                },
                {
                  title: 'Premium Amenities',
                  description: 'World-class facilities designed to exceed guest expectations',
                  icon: <Star className="w-12 h-12 text-blue-600" />
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <GlassCard>
                    <div className="text-blue-600 mb-4 flex justify-center">{item.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </GlassCard>
                </motion.div>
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
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold mb-8">What Our Partners Say</h2>
          </motion.div>

          <GlassCard>
            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-2xl italic text-muted-foreground mb-6 leading-relaxed">
                  "{testimonials.hotelDevelopment[0].testimonial}"
                </p>
                <div className="space-y-2">
                  <div className="font-semibold text-xl">{testimonials.hotelDevelopment[0].name}</div>
                  <div className="text-sm text-muted-foreground">{testimonials.hotelDevelopment[0].role}</div>
                  <div className="text-sm text-muted-foreground">{testimonials.hotelDevelopment[0].company}</div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-accent/5 to-blue-500/10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <GlassCard>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Redefine Hospitality?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's discuss how HIG Companies can help you achieve exceptional ROI in hotel development.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <GlassButton size="lg" className="hover:scale-105 transition-transform">
                    Start Conversation
                    <Phone className="w-5 h-5 ml-2" />
                  </GlassButton>
                </Link>
                <Link href="/">
                  <GlassButton variant="outline" size="lg" className="hover:scale-105 transition-transform">
                    View Other Divisions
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

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import PageHero from '../components/shared/PageHero';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero title="Contact Us" subtitle="Reach out to DMI Centre — we're here to help" />

      <section className="bg-[#f0f7fb]">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Info Panel */}
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#1a4e72] mb-6">Get In Touch</h2>
                <div className="space-y-5">
                  {[
                    { icon: MapPin, label: 'Address', value: 'Jadala Place, 2nd Floor\nNgong Lane, off Ngong Road\nNairobi, Kenya' },
                    { icon: Phone, label: 'Phone', value: '+254 722 755 828' },
                    { icon: Mail, label: 'Email', value: 'info@dmi.or.ke' },
                    { icon: Clock, label: 'Hours', value: 'Mon – Fri: 8:00 AM – 4:00 PM\nSat – Sun: Closed' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="p-2.5 bg-[#2596be]/10 rounded-xl shrink-0">
                        <item.icon className="w-5 h-5 text-[#1a4e72]" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{item.label}</p>
                        <p className="text-sm text-gray-700 mt-1 whitespace-pre-line">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Book Appointment */}
              <div className="bg-[#1a4e72] rounded-xl p-6 text-white">
                <h3 className="font-bold text-lg">Book an Appointment</h3>
                <p className="text-white/60 text-xs mt-2 leading-relaxed">
                  Need to see a diabetologist? Call us directly to schedule your appointment.
                </p>
                <a
                  href="tel:+254722755828"
                  className="mt-4 flex items-center gap-2 text-[#c9a84c] font-semibold text-sm hover:underline"
                >
                  <Phone className="w-4 h-4" /> +254 722 755 828
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-7 h-7 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1a4e72]">Message Sent</h3>
                    <p className="text-gray-500 text-sm mt-2">
                      Thank you for reaching out. We'll get back to you within 2 working days.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                      className="mt-6 text-sm text-[#1a4e72] font-medium hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-[#1a4e72] mb-6">Send Us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Full Name *</label>
                          <input
                            required
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Your full name"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-[#f0f7fb] focus:outline-none focus:ring-2 focus:ring-[#2596be]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Email Address *</label>
                          <input
                            required
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="you@example.com"
                            className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-[#f0f7fb] focus:outline-none focus:ring-2 focus:ring-[#2596be]"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Subject *</label>
                        <input
                          required
                          type="text"
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          placeholder="How can we help?"
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-[#f0f7fb] focus:outline-none focus:ring-2 focus:ring-[#2596be]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Message *</label>
                        <textarea
                          required
                          rows={5}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Tell us more..."
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-[#f0f7fb] focus:outline-none focus:ring-2 focus:ring-[#2596be] resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 bg-[#2596be] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#1a7a9e] transition-colors"
                      >
                        <Send className="w-4 h-4" /> Send Message
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(
        'service_6cy2jbe',
        'template_x7vmzit',
        {
          user_name: formData.name,
          user_email: formData.email,
          user_phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
        },
        'LRZfZEr8FjgJ6p76u'
      );

      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: '',
      });
    } catch {
      alert('Failed to send message. Please try again.');
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white">
      <section
        className="relative min-h-[42vh] flex items-center border-b border-[#2A2A2A]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1579548122080-c35fd6820ecb?auto=format&fit=crop&w=1950&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <p className="luxury-subtitle mb-4">Private Concierge</p>
          <h1 className="luxury-title mb-3">Contact Us</h1>
          <p className="luxury-text text-lg">Speak with our advisors for bespoke requests and expert guidance.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-4xl font-semibold tracking-[0.08em] mb-3">Get In Touch</h2>
            <p className="luxury-text mb-8 leading-relaxed">
              Whether you seek a custom masterpiece, a private appointment, or insight on premium
              stones, our team is ready to assist at every step.
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: MapPin,
                  title: 'Showroom Address',
                  text: '42 Diamond Market, Mahidharpura, Surat, Gujarat 395003, India',
                },
                {
                  icon: Phone,
                  title: 'Phone',
                  text: '+91 98765 43210 / +91 78901 23456',
                },
                {
                  icon: Mail,
                  title: 'Email',
                  text: 'info@shivgems.com / orders@shivgems.com',
                },
                {
                  icon: Clock,
                  title: 'Business Hours',
                  text: 'Mon-Sat: 10:00 AM - 7:00 PM | Sunday: By appointment',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 luxury-card p-5">
                  <div className="w-12 h-12 bg-[#D4AF37] rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-6 w-6 text-[#0F0F0F]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1 tracking-[0.04em]">{item.title}</h4>
                    <p className="text-[#B0B0B0] text-sm leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="luxury-card p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-[#D4AF37]" />
                </div>
                <h3 className="text-2xl font-serif font-semibold mb-2 tracking-[0.06em]">Message Sent</h3>
                <p className="luxury-text mb-6">Thank you. Our concierge team will reach out within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="luxury-button">
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-serif font-semibold mb-6 tracking-[0.06em]">Send A Message</h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="luxury-input"
                    />
                    <input
                      type="email"
                      name="email"
                      required
                      pattern="^[^\s@]+@[^\s@]+\.[^\s@]{2,}$"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="luxury-input"
                    />
                  </div>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="luxury-input"
                  />

                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="luxury-input"
                  >
                    <option>General Inquiry</option>
                    <option>Custom Design Request</option>
                    <option>Order Status</option>
                    <option>Book Showroom Appointment</option>
                    <option>Investment in Diamonds</option>
                    <option>Return / Exchange</option>
                    <option>Other</option>
                  </select>

                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us how we can help you"
                    className="luxury-input resize-none"
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-xs uppercase tracking-[0.12em] transition-all ${
                      isSubmitting
                        ? 'bg-[#2A2A2A] text-[#777777] cursor-not-allowed'
                        : 'bg-[#D4AF37] text-[#0F0F0F] hover:bg-[#F1C40F] hover:shadow-[0_0_28px_rgba(241,196,15,0.35)]'
                    }`}
                  >
                    {isSubmitting ? (
                      <>Sending...</>
                    ) : (
                      <>
                        <Send className="h-4 w-4" /> Send Message
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

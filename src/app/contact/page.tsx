'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Phone, Mail, MapPin, Clock, Send, User, MessageSquare } from 'lucide-react';
import { useForm } from 'react-hook-form';

export default function ContactPage() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data: unknown) => {
    alert('Message sent successfully! We will get back to you shortly.');
    reset();
  };

  return (
    <> <br/><br/> <br/><br/>
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading title="Get In Touch" subtitle="Contact Us" />
          <p className="text-text-secondary max-w-2xl mx-auto mt-4">
            Have questions? We'd love to hear from you. Reach out to us through any of the channels below.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold font-heading text-text mb-6">Contact Information</h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-border">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin size={22} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text">Address</h4>
                      <p className="text-text-secondary text-sm mt-1">{siteConfig.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-border">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone size={22} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text">Phone / WhatsApp</h4>
                      <p className="text-text-secondary text-sm mt-1">{siteConfig.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-border">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail size={22} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text">Email</h4>
                      <p className="text-text-secondary text-sm mt-1">{siteConfig.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-border">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock size={22} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text">Working Hours</h4>
                      <p className="text-text-secondary text-sm mt-1">Mon - Sat: 8:00 AM - 7:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Map */}
              <div className="rounded-2xl overflow-hidden shadow-lg border border-border h-64">
        <iframe
  src="https://www.google.com/maps?q=Leader's+Inn,+Karachi&hl=en&z=17&output=embed"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Leaders Inn Location"
/>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-border">
                <h2 className="text-2xl font-bold font-heading text-text mb-6">Send Us a Message</h2>
             <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      Full Name *
    </label>

    <div className="relative">
 

      <input
        {...register('name', { required: 'Name is required' })}
        className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-gray-50 border border-gray-200 text-gray-800 text-sm
        placeholder:text-gray-400 focus:bg-white focus:ring-4 focus:ring-blue-500/10 
        focus:border-blue-500 outline-none transition-all duration-300"
        placeholder="Enter your full name"
      />
    </div>

    {errors.name && (
      <p className="text-red-500 text-xs mt-2">
        Name is required
      </p>
    )}
  </div>


  <div className="grid sm:grid-cols-2 gap-5">

    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Email *
      </label>

      <input
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^\S+@\S+$/i,
            message: 'Invalid email'
          }
        })}
        className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border border-gray-200 
        text-gray-800 text-sm placeholder:text-gray-400
        focus:bg-white focus:ring-4 focus:ring-blue-500/10 
        focus:border-blue-500 outline-none transition-all"
        placeholder="your@email.com"
      />

      {errors.email && (
        <p className="text-red-500 text-xs mt-2">
          Valid email is required
        </p>
      )}
    </div>


    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Phone *
      </label>

      <input
        {...register('phone', { required: 'Phone is required' })}
        className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border border-gray-200 
        text-gray-800 text-sm placeholder:text-gray-400
        focus:bg-white focus:ring-4 focus:ring-blue-500/10 
        focus:border-blue-500 outline-none transition-all"
        placeholder="03XX-XXXXXXX"
      />

      {errors.phone && (
        <p className="text-red-500 text-xs mt-2">
          Phone is required
        </p>
      )}
    </div>

  </div>


  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      Subject
    </label>

    <input
      {...register('subject')}
      className="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border border-gray-200 
      text-gray-800 text-sm placeholder:text-gray-400
      focus:bg-white focus:ring-4 focus:ring-blue-500/10 
      focus:border-blue-500 outline-none transition-all"
      placeholder="How can we help you?"
    />
  </div>


  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">
      Message *
    </label>

    <div className="relative">
   

      <textarea
        {...register('message', { required: 'Message is required' })}
        rows={5}
        className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-gray-50 border border-gray-200 
        text-gray-800 text-sm placeholder:text-gray-400
        focus:bg-white focus:ring-4 focus:ring-blue-500/10 
        focus:border-blue-500 outline-none transition-all resize-none"
        placeholder="Write your message..."
      />
    </div>

    {errors.message && (
      <p className="text-red-500 text-xs mt-2">
        Message is required
      </p>
    )}
  </div>


  <button
    type="submit"
    className="w-full flex items-center justify-center gap-3 
    bg-gradient-to-r from-blue-600 to-purple-600 
    text-white py-4 rounded-2xl font-semibold
    hover:scale-[1.02] hover:shadow-xl
    transition-all duration-300"
  >
    Send Message
  </button>

</form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
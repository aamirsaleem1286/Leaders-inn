'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/lib/constants';
import { User, Phone, Mail, MessageSquare, BookOpen, ChevronDown } from 'lucide-react';
import { useForm } from 'react-hook-form';

export default function AdmissionPage() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data: unknown) => {
    alert('Form submitted successfully! We will contact you shortly.');
    reset();
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading title="Admission Process" subtitle="Join Us" />
          <p className="text-text-secondary max-w-2xl mx-auto mt-4">
            Simple steps to begin your educational journey with Leaders Inn Coaching Center.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 bg-background-secondary">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.admissionSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-border hover:shadow-xl transition-all">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-text text-lg mb-2">{step.title}</h3>
                  <p className="text-text-secondary text-sm">{step.description}</p>
                </div>
                {i < 3 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-border"
          >
            <h2 className="text-2xl font-bold font-heading text-text mb-6">Admission Form</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-text mb-1.5">Full Name *</label>
                  <div className="relative">
                    <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                    <input
                      {...register('name', { required: 'Name is required' })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-border text-text text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                      placeholder="Enter your full name"
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-1">Name is required</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1.5">Father Name *</label>
                  <div className="relative">
                    <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                    <input
                      {...register('fatherName', { required: 'Father name is required' })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-border text-text text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                      placeholder="Enter father's name"
                    />
                  </div>
                  {errors.fatherName && <p className="text-red-500 text-xs mt-1">Father name is required</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-text mb-1.5">Phone *</label>
                  <div className="relative">
                    <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                    <input
                      {...register('phone', { required: 'Phone is required' })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-border text-text text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                      placeholder="03XX-XXXXXXX"
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs mt-1">Phone is required</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1.5">WhatsApp</label>
                  <div className="relative">
                    <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                    <input
                      {...register('whatsapp')}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-border text-text text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                      placeholder="03XX-XXXXXXX"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1.5">Email</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    {...register('email', { pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-border text-text text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-text mb-1.5">Class *</label>
                  <div className="relative">
                    <select
                      {...register('class', { required: 'Class is required' })}
                      className="w-full px-4 py-3 rounded-xl border border-border text-text text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition appearance-none bg-white"
                    >
                      <option value="">Select Class</option>
                      <option>Class 1</option><option>Class 2</option><option>Class 3</option>
                      <option>Class 4</option><option>Class 5</option><option>Class 6</option>
                      <option>Class 7</option><option>Class 8</option><option>Class 9</option>
                      <option>Class 10</option><option>First Year</option><option>Second Year</option>
                      <option>B.Com</option><option>BBA</option><option>MBA</option>
                      <option>ACCA</option><option>ICMAP</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
                  </div>
                  {errors.class && <p className="text-red-500 text-xs mt-1">Please select a class</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1.5">Course *</label>
                  <div className="relative">
                    <select
                      {...register('course', { required: 'Course is required' })}
                      className="w-full px-4 py-3 rounded-xl border border-border text-text text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition appearance-none bg-white"
                    >
                      <option value="">Select Course</option>
                      <option>School Classes (1-10)</option>
                      <option>Intermediate</option>
                      <option>B.Com</option>
                      <option>BBA</option>
                      <option>MBA</option>
                      <option>ACCA</option>
                      <option>ICMAP</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
                  </div>
                  {errors.course && <p className="text-red-500 text-xs mt-1">Please select a course</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1.5">Message</label>
                <div className="relative">
                  <MessageSquare size={18} className="absolute left-3 top-3 text-text-muted" />
                  <textarea
                    {...register('message')}
                    rows={4}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-border text-text text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition resize-none"
                    placeholder="Any special requirements or questions..."
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40"
              >
                Submit Application
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}
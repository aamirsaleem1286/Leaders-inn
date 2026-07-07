import { Hero } from '@/components/home/Hero';
import { AboutPreview } from '@/components/home/AboutPreview';
import { Statistics } from '@/components/home/Statistics';
import { CoursesPreview } from '@/components/home/CoursesPreview';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { FacultyPreview } from '@/components/home/FacultyPreview';
import { FacilitiesPreview } from '@/components/home/FacilitiesPreview';
import { Testimonials } from '@/components/home/Testimonials';
import { GalleryPreview } from '@/components/home/GalleryPreview';
import { ScholarshipSection } from '@/components/home/ScholarshipSection';
import { LatestNews } from '@/components/home/LatestNews';
import { FAQPreview } from '@/components/home/FAQPreview';
import { CTASection } from '@/components/home/CTASection';

export default function Home() {
  return (
    <div className="flex flex-col gap-16">
      <Hero />
      <AboutPreview />
      <Statistics />
      <CoursesPreview />
      <WhyChooseUs />
      <FacultyPreview />
      <FacilitiesPreview />
      <Testimonials />
      <GalleryPreview />
      <ScholarshipSection />
      <LatestNews />
      <FAQPreview />
      <CTASection />
    </div>
  );
}
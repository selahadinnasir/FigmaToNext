import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedCompanies from './components/TrustedCompanies';
import Services from './components/Services';
import CTA from './components/CTA';
import CaseStudies from './components/CaseStudies';
import WorkingProcess from './components/WorkingProcess';
import TeamSection from './components/TeamSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustedCompanies />
      <Services />
      <CTA />
      <CaseStudies />
      <WorkingProcess />
      <TeamSection />
      <TestimonialsSection />
      <ContactForm />
      <Footer />
    </main>
  );
}

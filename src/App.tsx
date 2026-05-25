import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Experience from "./components/Experience";
import WhyHireMe from "./components/WhyHireMe";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import ContactBanner from "./components/ContactBanner";
import ScrollingMarquee from "./components/ScrollingMarquee";
import BlogPosts from "./components/BlogPosts";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-brand-dark antialiased selection:bg-brand-orange/20 selection:text-brand-orange">
      {/* Sticky Top Navigation */}
      <Navbar />

      {/* Main Single Page Sections Scroll container */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* My Specializations (Services) Panel */}
        <Services />

        {/* Work Pathway timeline block */}
        <Experience />

        {/* Why Hire Me detailed stat counts */}
        <WhyHireMe />

        {/* Category-Filterable Project Portfolio Grid */}
        <Portfolio />

        {/* Highly Trusted Client Testimonials quote slider */}
        <Testimonials />

        {/* Contact and Project Discussion Banner */}
        <ContactBanner />

        {/* Infinite Scrolling Marquee Strip */}
        <ScrollingMarquee />

        {/* Colorful Cover Blog Posts List */}
        <BlogPosts />
      </main>

      {/* Primary Brand Footer block */}
      <Footer />
    </div>
  );
}

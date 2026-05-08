"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Award, Calendar, MapPin, Star, Users, Wine } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="largeSizeMediumTitles"
        background="blurBottom"
        cardStyle="solid"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reserve",
          id: "contact",
        },
      ]}
      brandName="Canlis"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "radial-gradient",
      }}
      title="Seattle's Iconic Fine Dining"
      description="Experience the legacy of Pacific Northwest hospitality and culinary innovation in a setting like no other."
      kpis={[
        {
          value: "1950",
          label: "Established",
        },
        {
          value: "Award",
          label: "Win & James Beard",
        },
        {
          value: "Iconic",
          label: "Atmosphere",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Reserve a Table",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-view-halloween-cookies-concept_23-2148637722.jpg"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/romantic-table-setting-with-burning-candles-dried-flowers-with-many-decorative-details_169016-11019.jpg",
          alt: "Romantic table setting",
        },
        {
          src: "http://img.b2bpic.net/free-photo/wedding-table-number-decoration_23-2149433908.jpg",
          alt: "Wedding table",
        },
        {
          src: "http://img.b2bpic.net/free-photo/christmas-decor-house_23-2151207025.jpg",
          alt: "Christmas decor",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-rendering-steel-object_23-2151897694.jpg",
          alt: "Steel object rendering",
        },
        {
          src: "http://img.b2bpic.net/free-photo/people-having-dinner-luxurious-restaurants_23-2151081857.jpg",
          alt: "Luxurious restaurant dinner",
        },
      ]}
      avatarText="Loved by discerning guests worldwide"
      marqueeItems={[
        {
          type: "text",
          text: "Seasonal Ingredients",
        },
        {
          type: "text-icon",
          text: "Award-Winning",
          icon: Award,
        },
        {
          type: "text",
          text: "Panoramic Views",
        },
        {
          type: "text-icon",
          text: "Curated Wine List",
          icon: Wine,
        },
        {
          type: "text",
          text: "Unmatched Service",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Story"
      title="A Family Legacy"
      description="For over seven decades, our family has dedicated itself to the art of hospitality, creating moments that transcend the plate."
      subdescription="Rooted in our heritage and looking toward the future of flavor."
      icon={Award}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-couple-having-lunch-luxury-restaurant_23-2150598347.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          icon: Wine,
          title: "Cellar Collection",
          description: "Global selections meticulously curated for perfect pairings.",
        },
        {
          icon: Award,
          title: "Culinary Vision",
          description: "Technique-driven plates highlighting local, seasonal ingredients.",
        },
        {
          icon: Users,
          title: "Private Dining",
          description: "Tailored experiences for your most important celebrations.",
        },
      ]}
      title="The Art of Experience"
      description="Discover the elements that define our world-renowned dining journey."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Elena M.",
          role: "Food Critic",
          company: "Fine Dining Weekly",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-senior-man-luxurious-restaurant_23-2150517452.jpg",
        },
        {
          id: "2",
          name: "Marcus T.",
          role: "Enthusiast",
          company: "Seattle Local",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/dreams-young-woman-sitting-kitchen-looking-thoughtful_259150-57957.jpg",
        },
        {
          id: "3",
          name: "Sofia R.",
          role: "Traveler",
          company: "Global Explorer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-african-american-female-with-broad-pleasant-smile-rests-sidewalk-cafe-alone-enjoys-good-rest-summer-vacation_273609-3491.jpg",
        },
        {
          id: "4",
          name: "David W.",
          role: "Regular",
          company: "Tech Executive",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-luxury-restaurant_23-2150598415.jpg",
        },
        {
          id: "5",
          name: "Julie P.",
          role: "Celebration Guest",
          company: "Family Gatherings",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-holding-plate-with-muffin_107420-12322.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "5.0",
          label: "Average Rating",
        },
        {
          value: "10k+",
          label: "Memorable Dinners",
        },
        {
          value: "70+",
          label: "Years Served",
        },
      ]}
      title="Guest Reflections"
      description="Stories from those who have joined us at the table."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          icon: Star,
          title: "Awards",
          value: "15+",
        },
        {
          id: "m2",
          icon: Calendar,
          title: "Anniversaries Celebrated",
          value: "5000+",
        },
        {
          id: "m3",
          icon: MapPin,
          title: "Scenic Views",
          value: "1 Panoramic",
        },
      ]}
      title="By The Numbers"
      description="The impact of our dedication to craft."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What is the dress code?",
          content: "We encourage refined attire to match the elegance of the evening.",
        },
        {
          id: "q2",
          title: "Do you accommodate allergies?",
          content: "Yes, please inform us upon reservation so our culinary team can prepare accordingly.",
        },
        {
          id: "q3",
          title: "Is parking available?",
          content: "Valet service is available at our main entrance for your convenience.",
        },
      ]}
      title="Common Inquiries"
      description="Information to help you prepare for your reservation."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Reservations"
      title="Book Your Evening"
      description="Tables are limited. We look forward to welcoming you soon."
      buttons={[
        {
          text: "Reserve Now",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
          ],
        },
        {
          items: [
            {
              label: "Reservations",
              href: "#contact",
            },
            {
              label: "Gift Cards",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Canlis"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

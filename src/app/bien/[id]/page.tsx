"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Facebook, Instagram, Linkedin, Phone } from 'lucide-react';
import Link from 'next/link';

export default function PropertyDetailPage() {
  const navItems = [
    { name: "Accueil", id: "home" },
    { name: "Biens", id: "properties" },
    { name: "Services", id: "services" },
    { name: "À Propos", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  const socialLinks = [
    {
      icon: Facebook,
      href: "https://facebook.com/lerelaiselmouraadia",
      ariaLabel: "Facebook",
    },
    {
      icon: Instagram,
      href: "https://instagram.com/lerelaiselmouraadia",
      ariaLabel: "Instagram",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/company/lerelaiselmouraadia",
      ariaLabel: "LinkedIn",
    },
    {
      icon: Phone,
      href: "https://wa.me/213661234567",
      ariaLabel: "WhatsApp",
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="mediumLarge"
      sizing="large"
      background="none"
      cardStyle="inset"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={navItems}
          brandName="Le Relais El Mouradia"
          bottomLeftText="El Mouradia, Alger"
          bottomRightText="info@lerelaiselmouraadia.dz"
        />
      </div>

      <div id="property-hero" data-section="property-hero">
        <HeroSplitKpi
          background={{ variant: "plain" }}
          title="Détail de la Propriété"
          description="Explorez les caractéristiques exceptionnelles de cette propriété de prestige. Une sélection exclusive de biens haut de gamme à Alger, conçue pour les acquéreurs et investisseurs les plus exigeants."
          enableKpiAnimation={true}
          kpis={[
            { value: "350 m²", label: "Surface" },
            { value: "4 Ch", label: "Chambres" },
            { value: "250M DZD", label: "Prix" },
          ]}
          tag="Bien Exclusif"
          tagIcon="Sparkles"
          tagAnimation="slide-up"
          buttons={[
            { text: "Demander une Visite", href: "#contact" },
            { text: "Retour aux Biens", href: "/biens" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/empty-stone-stairway_1339-6118.jpg?_wi=3"
          imageAlt="Détail de la propriété"
          mediaAnimation="slide-up"
          imagePosition="right"
          useInvertedBackground={false}
        />
      </div>

      <div id="property-metrics" data-section="property-metrics">
        <MetricCardEleven
          metrics={[
            {
              id: "1",
              value: "2022",
              title: "Construction",
              description: "Architecte renommé international",
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-contemporary-modern-design-apartment-with-natural-light-fron-bir-window-white-curtain_609648-70.jpg?_wi=6",
              imageAlt: "Intérieur moderne",
            },
            {
              id: "2",
              value: "A+",
              title: "Efficacité Énergétique",
              description: "Certification écologique certifiée",
              imageSrc: "http://img.b2bpic.net/free-photo/outdoor-portrait-stylish-european-woman-pink-fashion-suit-outside-villa_343596-2153.jpg?_wi=5",
              imageAlt: "Extérieur du bien",
            },
          ]}
          animationType="slide-up"
          title="Caractéristiques Principales"
          description="Découvrez les points forts et les caractéristiques uniques qui font de cette propriété un investissement d'exception."
          tag="Avantages"
          tagIcon="Award"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="property-testimonials" data-section="property-testimonials">
        <TestimonialCardTwelve
          testimonials={[
            { id: "1", name: "Samir Benali", imageSrc: "http://img.b2bpic.net/free-photo/confused-senior-businessman-wearing-suit_1262-3747.jpg?_wi=2" },
            { id: "2", name: "Fatima Mansouri", imageSrc: "http://img.b2bpic.net/free-photo/horizontal-portrait-beautiful-fashionable-teenage-girl-with-fair-hair_176532-8114.jpg?_wi=2" },
            { id: "3", name: "Khaled Hadjbrahim", imageSrc: "http://img.b2bpic.net/free-photo/content-senior-businessman-with-arms-crossed_1262-1790.jpg?_wi=2" },
            { id: "4", name: "Leila Bouhadiba", imageSrc: "http://img.b2bpic.net/free-photo/portrait-attractive-caucasian-smiling-woman_93675-135489.jpg?_wi=2" },
          ]}
          cardTitle="Nos clients sont satisfaits de leurs acquisitions. Découvrez leurs témoignages et leur confiance envers nos services."
          cardTag="Clients Satisfaits"
          cardTagIcon="Heart"
          cardAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Le Relais El Mouradia"
          copyrightText="© 2025 Le Relais El Mouradia. Tous droits réservés."
          socialLinks={socialLinks}
        />
      </div>
    </ThemeProvider>
  );
}
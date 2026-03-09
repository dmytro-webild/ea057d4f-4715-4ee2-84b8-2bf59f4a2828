"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import BlogCardTwo from "@/components/sections/blog/BlogCardTwo";
import FooterCard from "@/components/sections/footer/FooterCard";
import { Facebook, Instagram, Linkedin, Phone, Newspaper } from "lucide-react";

export default function BlogPage() {
  const navItems = [
    { name: "Accueil", id: "/" },
    { name: "Biens", id: "/biens" },
    { name: "Services", id: "/services" },
    { name: "À Propos", id: "/a-propos" },
    { name: "Contact", id: "/contact" },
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

      <div id="blog" data-section="blog">
        <BlogCardTwo
          blogs={[
            {
              id: "1",
              category: ["Marché", "Tendances"],
              title: "Tendances du Marché Immobilier Algérien 2025",
              excerpt:
                "Analyse approfondie des évolutions du marché : prix, demande, opportunités d'investissement. Les facteurs qui définissent le secteur en 2025.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/business-report-graphs-charts-business-concept_1150-2253.jpg?_wi=2",
              imageAlt: "Analyse des tendances du marché",
              authorName: "Dr. Karim Osman",
              authorAvatar:
                "http://img.b2bpic.net/free-photo/confused-senior-businessman-wearing-suit_1262-3747.jpg",
              date: "15 Janvier 2025",
            },
            {
              id: "2",
              category: ["Conseils", "Acheteurs"],
              title: "Guide Complet de l'Acheteur : 10 Conseils Essentiels",
              excerpt:
                "Tout ce que vous devez savoir avant d'acheter une propriété en Algérie. Checklist, points d'attention et stratégies pour faire le bon choix.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/side-view-real-estate-agent-presenting-house_23-2150225269.jpg?_wi=2",
              imageAlt: "Guide de l'acheteur immobilier",
              authorName: "Mme Nadia Lakhdari",
              authorAvatar:
                "http://img.b2bpic.net/free-photo/horizontal-portrait-beautiful-fashionable-teenage-girl-with-fair-hair_176532-8114.jpg",
              date: "8 Janvier 2025",
            },
            {
              id: "3",
              category: ["Investissement", "ROI"],
              title: "Investissement Immobilier : Maximiser Votre ROI",
              excerpt:
                "Stratégies éprouvées pour optimiser vos retours sur investissement immobilier. Analyse des secteurs porteurs et des modèles de rentabilité.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/real-estate-housing-brokerage-concept_53876-123724.jpg?_wi=2",
              imageAlt: "Stratégie d'investissement immobilier",
              authorName: "M. Rachid Bouvier",
              authorAvatar:
                "http://img.b2bpic.net/free-photo/content-senior-businessman-with-arms-crossed_1262-1790.jpg",
              date: "25 Décembre 2024",
            },
          ]}
          title="Actualités & Conseils"
          description="Restez informé sur les tendances du marché immobilier algérien, les conseils d'investissement et les actualisations du secteur."
          tag="Blog"
          tagIcon={Newspaper}
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
          buttons={[
            {
              text: "Accueil",
              href: "/",
            },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Le Relais El Mouradia"
          copyrightText="© 2025 Le Relais El Mouradia. Tous droits réservés."
          socialLinks={[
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
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
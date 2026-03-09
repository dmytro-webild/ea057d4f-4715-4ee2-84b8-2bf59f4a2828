"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureCardTwentyOne from "@/components/sections/feature/FeatureCardTwentyOne";
import MetricCardEleven from "@/components/sections/metrics/MetricCardEleven";
import FooterCard from "@/components/sections/footer/FooterCard";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Phone } from "lucide-react";

export default function AboutPage() {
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

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Qui Sommes-Nous"
          description={[
            "Le Relais El Mouradia est une agence immobilière de prestige fondée en 2022, basée au cœur du quartier exclusif d'El Mouradia à Alger. Nous nous spécialisons dans la commercialisation de biens d'exception : villas architecturales, appartements de standing, propriétés de prestige, et investissements immobiliers de haut niveau.",
            "Notre mission est de servir une clientèle exigeante composée d'acquéreurs avisés et d'investisseurs avertis, en Algérie et dans la diaspora (France, Canada, Golfe). Nous maîtrisons les subtilités du marché immobilier algérien et comprenons les attentes des investisseurs internationaux. Chaque transaction est traitée avec le sérieux et l'élégance qu'elle mérite.",
            "Nos valeurs fondamentales : Intégrité absolue, expertise reconnue, confidentialité totale, et engagement envers l'excellence dans chaque aspect de notre activité.",
          ]}
          buttons={[
            {
              text: "Nos Services",
              href: "/services",
            },
          ]}
          buttonAnimation="slide-up"
          showBorder={true}
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentyOne
          title="Nos Services"
          description="Une gamme complète de services immobiliers conçus pour répondre à vos besoins spécifiques, que vous soyez acheteur, vendeur, investisseur ou gestionnaire."
          tag="Services Premium"
          tagIcon="Briefcase"
          tagAnimation="slide-up"
          accordionItems={[
            {
              id: "1",
              title: "Achat de Propriétés",
              content:
                "Notre équipe vous guide à travers chaque étape du processus d'achat. Nous maîtrisons les démarches légales, les négociations et les financement. Accès exclusif à notre portefeuille de propriétés sélectionnées avec rigueur.",
            },
            {
              id: "2",
              title: "Vente de Biens",
              content:
                "Marketing haut de gamme, photographie professionnelle, visites qualifiées et négociation stratégique. Nous maximisons la valeur de votre propriété et assurons une transaction en toute confiance.",
            },
            {
              id: "3",
              title: "Location Long Terme",
              content:
                "Locations résidentielles et commerciales pour les expatriés et investisseurs. Gestion complète du contrat de location, renseignements sur le locataire, et suivi administratif.",
            },
            {
              id: "4",
              title: "Gestion Locative",
              content:
                "Gestion intégrale de votre patrimoine immobilier : collecte des loyers, maintenance, déclarations fiscales, communication avec les locataires. Tranquillité d'esprit totale.",
            },
            {
              id: "5",
              title: "Conseil & Estimation",
              content:
                "Expertise en évaluation de propriétés, conseils d'investissement, analyses de marché et stratégies patrimoniales. Nos consultants vous aident à prendre les meilleures décisions.",
            },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/mature-professional-explaining-agreement-details-young-customers_74855-10269.jpg?_wi=4"
          imageAlt="Consultation immobilière"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          mediaPosition="left"
          buttons={[
            {
              text: "Plus de Détails",
              href: "/services",
            },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardEleven
          metrics={[
            {
              id: "1",
              value: "200+",
              title: "Propriétés Gérées",
              description: "Portefeuille exclusif de biens haut de gamme",
              imageSrc:
                "http://img.b2bpic.net/free-photo/beautiful-contemporary-modern-design-apartment-with-natural-light-fron-bir-window-white-curtain_609648-70.jpg?_wi=8",
              imageAlt: "Propriété de prestige",
            },
            {
              id: "2",
              value: "95%",
              title: "Taux de Satisfaction",
              description: "Clients satisfaits et fidèles à nos services",
              imageSrc:
                "http://img.b2bpic.net/free-photo/outdoor-portrait-stylish-european-woman-pink-fashion-suit-outside-villa_343596-2153.jpg?_wi=6",
              imageAlt: "Client satisfait",
            },
          ]}
          animationType="slide-up"
          title="Pourquoi Nous Choisir"
          description="Des résultats tangibles qui témoignent de notre engagement envers l'excellence et la satisfaction client."
          tag="Notre Force"
          tagIcon="Award"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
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
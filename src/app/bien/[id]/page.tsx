"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import FeatureCardTwentyOne from "@/components/sections/feature/FeatureCardTwentyOne";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterCard from "@/components/sections/footer/FooterCard";
import { Facebook, Instagram, Linkedin, Phone, Home, MapPin, Ruler } from "lucide-react";
import Link from "next/link";

export default function PropertyDetailPage() {
  const navItems = [
    { name: "Accueil", id: "/" },
    { name: "Biens", id: "/biens" },
    { name: "Services", id: "/services" },
    { name: "À Propos", id: "/a-propos" },
    { name: "Contact", id: "#contact" },
  ];

  const socialLinks = [
    {
      icon: Facebook,
      href: "https://facebook.com/lerelaiselmouraadia",      ariaLabel: "Facebook"},
    {
      icon: Instagram,
      href: "https://instagram.com/lerelaiselmouraadia",      ariaLabel: "Instagram"},
    {
      icon: Linkedin,
      href: "https://linkedin.com/company/lerelaiselmouraadia",      ariaLabel: "LinkedIn"},
    {
      icon: Phone,
      href: "https://wa.me/213661234567",      ariaLabel: "WhatsApp"},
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

      <div id="property-details" data-section="property-details">
        <FeatureCardTwentyOne
          title="Détails de la Propriété"
          description="Explorez les caractéristiques complètes et les spécifications détaillées de cette propriété d'exception."
          tag="Détails Complets"
          tagIcon={Home}
          tagAnimation="slide-up"
          accordionItems={[
            {
              id: "1",              title: "Description Générale",              content:
                "Villa de prestige située au cœur d'El Mouradia, offrant une architecture contemporaine exceptionnelle combinée à des finitions de luxe. Cette propriété incarne l'élégance et le confort moderne avec une attention particulière aux détails et à la qualité des matériaux utilisés."},
            {
              id: "2",              title: "Caractéristiques Principales",              content:
                "Superficie : 450m². Piscine privée avec chauffage. Garage souterrain. Jardin aménagé. Terrasses vue panoramique. Ascenseur privé. Système domotique intégré. Climatisation centralisée. Cuisine équipée haut de gamme."},
            {
              id: "3",              title: "Localisation & Accès",              content:
                "Adresse : El Mouradia, Alger. Accès direct aux restaurants et commerces haut de gamme. Proximité des écoles internationales. À 15 minutes de l'aéroport. Quartier sécurisé avec contrôle d'accès 24/7. Transport en commun à proximité."},
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/beautiful-contemporary-modern-design-apartment-with-natural-light-fron-bir-window-white-curtain_609648-70.jpg?_wi=8"
          imageAlt="Détails de la propriété"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          mediaPosition="left"
          buttons={[
            { text: "Nous Contacter", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="property-contact" data-section="property-contact">
        <ContactSplit
          tag="Intéressé par cette Propriété"
          title="Obtenez Plus d'Informations"
          description="Contactez nos agents pour visiter cette propriété ou pour obtenir des informations détaillées et un dossier complet."
          tagIcon={MapPin}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/beautiful-contemporary-modern-design-apartment-with-natural-light-fron-bir-window-white-curtain_609648-70.jpg?_wi=9"
          imageAlt="Vue de la propriété"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Votre adresse email"
          buttonText="Soumettre"
          termsText="Nous respectons votre confidentialité. Vos données ne seront jamais partagées."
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
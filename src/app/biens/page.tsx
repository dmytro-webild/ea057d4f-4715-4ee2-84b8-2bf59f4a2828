"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import FooterCard from "@/components/sections/footer/FooterCard";
import Link from "next/link";
import { Sparkles, Facebook, Instagram, Linkedin, Phone } from "lucide-react";

export default function PropertiesPage() {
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
          navItems={[
            { name: "Accueil", id: "/" },
            { name: "Biens", id: "/biens" },
            { name: "Services", id: "/services" },
            { name: "À Propos", id: "/about" },
            { name: "Contact", id: "#contact" },
          ]}
          brandName="Le Relais El Mouradia"
          bottomLeftText="El Mouradia, Alger"
          bottomRightText="info@lerelaiselmouraadia.dz"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Notre Portefeuille Complet"
          description="Découvrez l'ensemble de nos propriétés disponibles, des villas de prestige aux appartements haut de gamme en passant par les propriétés d'investissement stratégique à Alger."
          background={{ variant: "plain" }}
          kpis={[
            { value: "200+", label: "Propriétés Disponibles" },
            { value: "50M - 250M", label: "Gamme de Prix DZD" },
            { value: "12 Quartiers", label: "Zones Premium" },
          ]}
          enableKpiAnimation={true}
          tag="Catalogue Complet"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Contacter un Agent", href: "#" },
            { text: "Demander une Visite", href: "#" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/empty-stone-stairway_1339-6118.jpg?_wi=2"
          imageAlt="Portefeuille de propriétés"
          mediaAnimation="slide-up"
          imagePosition="right"
          useInvertedBackground={false}
        />
      </div>

      <div id="properties-grid" data-section="properties-grid">
        <ProductCardOne
          title="Tous Nos Biens"
          description="Une sélection exhaustive de propriétés triées par quartier, type et gamme de prix. Chaque bien a été soigneusement évalué et présenté par nos experts."
          products={[
            {
              id: "1",
              name: "Villa Contemporaine El Mouradia",
              price: "250 000 000 DZD",
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-contemporary-modern-design-apartment-with-natural-light-fron-bir-window-white-curtain_609648-70.jpg?_wi=4",
              imageAlt: "Villa contemporaine",
            },
            {
              id: "2",
              name: "Propriété avec Piscine - Hydra",
              price: "180 000 000 DZD",
              imageSrc: "http://img.b2bpic.net/free-photo/outdoor-portrait-stylish-european-woman-pink-fashion-suit-outside-villa_343596-2153.jpg?_wi=3",
              imageAlt: "Villa avec piscine",
            },
            {
              id: "3",
              name: "Penthouse Standing - Alger Centre",
              price: "95 000 000 DZD",
              imageSrc: "http://img.b2bpic.net/free-photo/cozy-lively-home-interior-design_23-2151118953.jpg?_wi=2",
              imageAlt: "Penthouse luxe",
            },
            {
              id: "4",
              name: "Résidence de Prestige - Bab El Oued",
              price: "175 000 000 DZD",
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-contemporary-modern-design-apartment-with-natural-light-fron-bir-window-white-curtain_609648-70.jpg?_wi=5",
              imageAlt: "Résidence prestige",
            },
            {
              id: "5",
              name: "Villa Architecturale - Kouba",
              price: "220 000 000 DZD",
              imageSrc: "http://img.b2bpic.net/free-photo/outdoor-portrait-stylish-european-woman-pink-fashion-suit-outside-villa_343596-2153.jpg?_wi=4",
              imageAlt: "Villa architecturale",
            },
            {
              id: "6",
              name: "Appartement Haut Standing - Centre",
              price: "85 000 000 DZD",
              imageSrc: "http://img.b2bpic.net/free-photo/cozy-lively-home-interior-design_23-2151118953.jpg?_wi=3",
              imageAlt: "Appartement standing",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Le Relais El Mouradia"
          copyrightText="© 2025 Le Relais El Mouradia. Tous droits réservés."
          socialLinks={[
            { icon: Facebook, href: "https://facebook.com/lerelaiselmouraadia", ariaLabel: "Facebook" },
            { icon: Instagram, href: "https://instagram.com/lerelaiselmouraadia", ariaLabel: "Instagram" },
            { icon: Linkedin, href: "https://linkedin.com/company/lerelaiselmouraadia", ariaLabel: "LinkedIn" },
            { icon: Phone, href: "https://wa.me/213661234567", ariaLabel: "WhatsApp" },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
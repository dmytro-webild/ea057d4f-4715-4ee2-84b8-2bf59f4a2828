"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Facebook, Instagram, Linkedin, Phone, Briefcase, Mail } from 'lucide-react';
import Link from 'next/link';

export default function ServicesPage() {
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

      <div id="services-overview" data-section="services-overview">
        <FeatureCardTwentyOne
          title="Nos Services Immobiliers"
          description="Une gamme complète de services immobiliers conçus pour répondre à vos besoins spécifiques, que vous soyez acheteur, vendeur, investisseur ou gestionnaire. Chaque service est conçu avec excellence et professionnalisme."
          tag="Services Premium"
          tagIcon="Briefcase"
          tagAnimation="slide-up"
          accordionItems={[
            {
              id: "1",
              title: "Achat de Propriétés",
              content: "Notre équipe vous guide à travers chaque étape du processus d'achat. Nous maîtrisons les démarches légales, les négociations et les financement. Accès exclusif à notre portefeuille de propriétés sélectionnées avec rigueur. Conseil personnalisé pour trouver la propriété qui correspond à vos critères et votre budget.",
            },
            {
              id: "2",
              title: "Vente de Biens",
              content: "Marketing haut de gamme, photographie professionnelle, visites qualifiées et négociation stratégique. Nous maximisons la valeur de votre propriété et assurons une transaction en toute confiance. Nos experts évaluent correctement votre bien pour obtenir le meilleur prix sur le marché.",
            },
            {
              id: "3",
              title: "Location Long Terme",
              content: "Locations résidentielles et commerciales pour les expatriés et investisseurs. Gestion complète du contrat de location, renseignements sur le locataire, et suivi administratif. Nous garantissons des locataires solvables et une gestion transparente de vos biens.",
            },
            {
              id: "4",
              title: "Gestion Locative",
              content: "Gestion intégrale de votre patrimoine immobilier : collecte des loyers, maintenance, déclarations fiscales, communication avec les locataires. Tranquillité d'esprit totale. Nos équipes assurent que vos biens sont entretenus selon les normes les plus élevées.",
            },
            {
              id: "5",
              title: "Conseil & Estimation",
              content: "Expertise en évaluation de propriétés, conseils d'investissement, analyses de marché et stratégies patrimoniales. Nos consultants vous aident à prendre les meilleures décisions. Nous analysons les tendances du marché pour vous proposer des opportunités d'investissement stratégiques.",
            },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/mature-professional-explaining-agreement-details-young-customers_74855-10269.jpg?_wi=2"
          imageAlt="Consultation immobilière"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          mediaPosition="left"
          buttons={[
            { text: "Nous Contacter", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="service-packages" data-section="service-packages">
        <ProductCardOne
          title="Forfaits de Services Spécialisés"
          description="Découvrez nos packages de services conçus pour répondre aux besoins spécifiques des acquéreurs, vendeurs et investisseurs immobiliers."
          tag="Packages Exclusifs"
          tagIcon="Package"
          tagAnimation="slide-up"
          products={[
            {
              id: "1",
              name: "Package Acheteur Premium",
              price: "À partir de 5%",
              imageSrc: "http://img.b2bpic.net/free-photo/mature-professional-explaining-agreement-details-young-customers_74855-10269.jpg?_wi=3",
              imageAlt: "Service achat",
            },
            {
              id: "2",
              name: "Package Vendeur Complet",
              price: "À partir de 8%",
              imageSrc: "http://img.b2bpic.net/free-photo/couple-signing-papers-fr-new-house_23-2149383566.jpg",
              imageAlt: "Service vente",
            },
            {
              id: "3",
              name: "Package Gestion Immobilière",
              price: "À partir de 12%",
              imageSrc: "http://img.b2bpic.net/free-photo/successful-business-team-watching-content-computer-monitor-together-discussing-project-sitting-workplace-pointing-display-business-communication-teamwork-concept_74855-12016.jpg",
              imageAlt: "Service gestion",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "Obtenir un Devis", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="services-contact" data-section="services-contact">
        <ContactSplit
          tag="Nous Contacter"
          title="Parlons de Vos Besoins Immobiliers"
          description="Contactez notre équipe pour discuter de vos besoins en services immobiliers. Nous sommes disponibles pour vous proposer une solution sur mesure adaptée à votre situation."
          tagIcon="Mail"
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/beautiful-contemporary-modern-design-apartment-with-natural-light-fron-bir-window-white-curtain_609648-70.jpg?_wi=7"
          imageAlt="Nos locaux"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Votre adresse email"
          buttonText="Soumettre"
          termsText="Nous respectons votre confidentialité. Vos données ne seront jamais partagées."
          onSubmit={(email) => console.log("Contact request from:", email)}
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
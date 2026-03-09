"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterCard from "@/components/sections/footer/FooterCard";
import { Facebook, Instagram, Linkedin, Phone } from "lucide-react";

export default function ContactPage() {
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
            { name: "Accueil", id: "home" },
            { name: "Biens", id: "properties" },
            { name: "Services", id: "services" },
            { name: "À Propos", id: "about" },
            { name: "Contact", id: "contact" },
          ]}
          brandName="Le Relais El Mouradia"
          bottomLeftText="El Mouradia, Alger"
          bottomRightText="info@lerelaiselmouraadia.dz"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Contactez-Nous"
          title="Parlons de Votre Projet Immobilier"
          description="Que vous cherchiez à acheter, vendre, ou investir, notre équipe est à votre écoute pour vous proposer une solution sur mesure. Contactez-nous dès aujourd'hui."
          tagIcon={Phone}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/beautiful-contemporary-modern-design-apartment-with-natural-light-fron-bir-window-white-curtain_609648-70.jpg?_wi=9"
          imageAlt="Bureau Le Relais El Mouradia"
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
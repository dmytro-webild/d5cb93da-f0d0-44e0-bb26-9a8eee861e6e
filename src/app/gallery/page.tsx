"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";

export default function GalleryPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Menu", id: "/menu" },
    { name: "About", id: "/about" },
    { name: "Gallery", id: "/gallery" },
    { name: "Contact", id: "/contact" },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="medium"
      sizing="largeSmall"
      background="noiseDiagonalGradient"
      cardStyle="solid"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Spice Bliss"
          navItems={navItems}
          button={{
            text: "Book Table",
            href: "/contact",
          }}
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardOne
          title="Featured Dishes"
          description="Handpicked specialties that define our culinary excellence"
          tag="Our Menu"
          products={[
            {
              id: "1",
              name: "Tandoori Chicken",
              price: "₹350",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-fried-cauliflower-plate-with-greens-lemon-dark-wooden-background-horizontal_176474-5236.jpg?_wi=3",
              imageAlt: "tandoori chicken on plate close up",
            },
            {
              id: "2",
              name: "Paneer Tikka",
              price: "₹280",
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-grilled-potatoes-with-black-pepper-greens-garlic-tablecloth_141793-7205.jpg?_wi=3",
              imageAlt: "paneer tikka appetizer skewers colorful",
            },
            {
              id: "3",
              name: "Biryani Special",
              price: "₹420",
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-assortment-with-delicious-pakistan-meal_23-2148821541.jpg?_wi=3",
              imageAlt: "biryani rice bowl aromatic spices",
            },
            {
              id: "4",
              name: "Sambar Rice",
              price: "₹200",
              imageSrc: "http://img.b2bpic.net/free-photo/lentil-soup-with-vegetables-bowl-black-background_123827-30236.jpg?_wi=3",
              imageAlt: "sambar rice bowl south indian lentils",
            },
            {
              id: "5",
              name: "Butter Chicken",
              price: "₹380",
              imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-indian-food-arrangement_23-2148734736.jpg?_wi=3",
              imageAlt: "butter chicken creamy curry bowl",
            },
            {
              id: "6",
              name: "Gulab Jamun",
              price: "₹120",
              imageSrc: "http://img.b2bpic.net/free-psd/top-view-traditional-indian-dessert_23-2150634504.jpg?_wi=3",
              imageAlt: "gulab jamun indian sweet dessert close up",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            {
              text: "View Full Menu",
              href: "/menu",
            },
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Food Lovers"
          description="Featured in Bhubaneswar's top restaurant guides and trusted by thousands of locals"
          tag="Awards & Recognition"
          names={[
            "Google Top Rated",
            "Zomato Premium",
            "TripAdvisor Choice",
            "Local Favorite",
            "Best Odia Cuisine",
            "Excellence Award",
            "Community Favorite",
            "Chef's Selection",
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to indulge in exceptional dining? Book your table now or place an order for delivery. We're excited to serve you!"
          animationType="entrance-slide"
          buttons={[
            {
              text: "Book Table",
              href: "/contact",
            },
            {
              text: "WhatsApp Order",
              href: "https://wa.me/919876543210",
            },
          ]}
          background={{
            variant: "plain",
          }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Spice Bliss"
          leftLink={{
            text: "Privacy Policy",
            href: "#",
          }}
          rightLink={{
            text: "Follow Us",
            href: "https://instagram.com",
          }}
        />
      </div>
    </ThemeProvider>
  );
}
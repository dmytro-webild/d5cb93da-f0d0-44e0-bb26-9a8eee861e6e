"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import TextAbout from "@/components/sections/about/TextAbout";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";

export default function MenuPage() {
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
      {/* Navbar */}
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

      {/* Menu Introduction */}
      <div id="menu-intro" data-section="menu-intro">
        <TextAbout
          tag="Our Culinary Journey"
          title="Discover our complete menu featuring authentic Indian and Odia specialties, crafted with the finest ingredients and traditional cooking techniques passed down through generations."
          useInvertedBackground={false}
          buttons={[
            {
              text: "Order Online",
              href: "https://www.zomato.com",
            },
          ]}
        />
      </div>

      {/* Full Menu Showcase */}
      <div id="menu-showcase" data-section="menu-showcase">
        <ProductCardOne
          title="Complete Menu"
          description="Explore all our dishes - from appetizers to desserts, each prepared with passion and authentic recipes"
          tag="All Items"
          products={[
            {
              id: "1",
              name: "Tandoori Chicken",
              price: "₹350",
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-fried-cauliflower-plate-with-greens-lemon-dark-wooden-background-horizontal_176474-5236.jpg?_wi=2",
              imageAlt: "tandoori chicken on plate close up",
            },
            {
              id: "2",
              name: "Paneer Tikka",
              price: "₹280",
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-grilled-potatoes-with-black-pepper-greens-garlic-tablecloth_141793-7205.jpg?_wi=2",
              imageAlt: "paneer tikka appetizer skewers colorful",
            },
            {
              id: "3",
              name: "Biryani Special",
              price: "₹420",
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-assortment-with-delicious-pakistan-meal_23-2148821541.jpg?_wi=2",
              imageAlt: "biryani rice bowl aromatic spices",
            },
            {
              id: "4",
              name: "Sambar Rice",
              price: "₹200",
              imageSrc: "http://img.b2bpic.net/free-photo/lentil-soup-with-vegetables-bowl-black-background_123827-30236.jpg?_wi=2",
              imageAlt: "sambar rice bowl south indian lentils",
            },
            {
              id: "5",
              name: "Butter Chicken",
              price: "₹380",
              imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-indian-food-arrangement_23-2148734736.jpg?_wi=2",
              imageAlt: "butter chicken creamy curry bowl",
            },
            {
              id: "6",
              name: "Gulab Jamun",
              price: "₹120",
              imageSrc: "http://img.b2bpic.net/free-psd/top-view-traditional-indian-dessert_23-2150634504.jpg?_wi=2",
              imageAlt: "gulab jamun indian sweet dessert close up",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            {
              text: "Make a Reservation",
              href: "/contact",
            },
          ]}
        />
      </div>

      {/* Specialties Section */}
      <div id="menu-specialties" data-section="menu-specialties">
        <TextAbout
          tag="Chef's Recommendations"
          title="Don't miss our signature dishes - these are customer favorites that showcase the best of our culinary expertise and commitment to quality."
          useInvertedBackground={false}
          buttons={[
            {
              text: "Call for Details",
              href: "#",
            },
          ]}
        />
      </div>

      {/* Footer */}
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
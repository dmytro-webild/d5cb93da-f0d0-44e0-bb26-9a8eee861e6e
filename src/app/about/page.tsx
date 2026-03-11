"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import TextAbout from "@/components/sections/about/TextAbout";
import TestimonialCardSix from "@/components/sections/testimonial/TestimonialCardSix";
import ContactText from "@/components/sections/contact/ContactText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";

export default function AboutPage() {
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

      <div id="about" data-section="about">
        <TextAbout
          tag="Our Story"
          title="Welcome to Spice Bliss - Where tradition meets innovation in every plate. We celebrate authentic Odia and Indian cuisine with premium ingredients and passion-driven cooking."
          useInvertedBackground={false}
          buttons={[
            {
              text: "Explore Our Menu",
              href: "/menu",
            },
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="What Our Guests Say"
          description="Real reviews from satisfied customers who've experienced Spice Bliss"
          tag="Testimonials"
          testimonials={[
            {
              id: "1",
              name: "Rajesh Kumar",
              handle: "@food_blogger",
              testimonial: "The best restaurant in Bhubaneswar! Every dish is a masterpiece. The tandoori chicken is absolutely incredible.",
              imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-outdoors-portrait_158595-3552.jpg?_wi=2",
              imageAlt: "professional headshot man smiling confident",
            },
            {
              id: "2",
              name: "Priya Sharma",
              handle: "@home_baker",
              testimonial: "Amazing ambiance and authentic flavors. The service was impeccable. Highly recommend for celebrations!",
              imageSrc: "http://img.b2bpic.net/free-photo/wonderful-brown-haired-girl-white-shirt-spending-time-home-portrait-lovable-curly-female-model-posing-light-wall-with-pleasure_197531-22013.jpg?_wi=2",
              imageAlt: "woman portrait smiling professional headshot",
            },
            {
              id: "3",
              name: "Amit Patel",
              handle: "@travel_bug",
              testimonial: "This place has won my heart. The biryani is perfectly cooked and the hospitality is top-notch.",
              imageSrc: "http://img.b2bpic.net/free-photo/handsome-gay-official-suit-looking-camera-front-view-bearded-caucasian-man-smiling-camera-getting-dressed-wedding-ceremony-with-lover-lgbt-love-marriage-concept_74855-22937.jpg?_wi=2",
              imageAlt: "man headshot portrait business professional",
            },
            {
              id: "4",
              name: "Sneha Mishra",
              handle: "@foodie_tales",
              testimonial: "Fresh ingredients, authentic recipes, friendly staff. Everything was perfect from start to finish.",
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-businesswoman-indoors_23-2148824829.jpg?_wi=2",
              imageAlt: "woman professional portrait headshot",
            },
            {
              id: "5",
              name: "Vikram Singh",
              handle: "@chef_reviews",
              testimonial: "Outstanding culinary skills demonstrated in every plate. A true gem in Bhubaneswar's restaurant scene.",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-old-person-portrait_23-2149254432.jpg?_wi=2",
              imageAlt: "man portrait professional confident smile",
            },
            {
              id: "6",
              name: "Anjali Gupta",
              handle: "@lifestyle_blogger",
              testimonial: "The perfect blend of taste and aesthetics. Their desserts are divine. Will definitely come back!",
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-female-staff-airport-terminal_107420-85049.jpg?_wi=2",
              imageAlt: "woman headshot portrait professional",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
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
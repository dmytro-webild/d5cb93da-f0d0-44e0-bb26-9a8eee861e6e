import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import { Figtree } from "next/font/google";
import "./globals.css";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const halant = Halant({
  variable: "--font-halant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Spice Bliss - Best Restaurant in Bhubaneswar | Order Online",
  description: "Discover authentic Indian cuisine at Spice Bliss, Bhubaneswar's premier restaurant. Fresh ingredients, warm hospitality. Book a table or order online today.",
  keywords: "best restaurant Bhubaneswar, Indian restaurant, authentic cuisine, fine dining, food delivery, table reservation",
  metadataBase: new URL("https://spicebliss.example.com"),
  alternates: {
    canonical: "https://spicebliss.example.com",
  },
  openGraph: {
    title: "Spice Bliss Restaurant Bhubaneswar",
    description: "Experience culinary excellence with authentic Indian flavors and premium hospitality",
    siteName: "Spice Bliss",
    url: "https://spicebliss.example.com",
    type: "website",
    images: [
      {
        url: "http://img.b2bpic.net/free-photo/two-men-cafe_23-2147775893.jpg",
        alt: "Spice Bliss Restaurant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spice Bliss - Best Restaurant in Bhubaneswar",
    description: "Authentic Indian cuisine with warm hospitality. Book your table now.",
    images: ["http://img.b2bpic.net/free-photo/two-men-cafe_23-2147775893.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${halant.variable} ${inter.variable} ${figtree.variable} antialiased`}
        >
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
          }}
        />
        </body>
      </ServiceWrapper>
    </html>
  );
}
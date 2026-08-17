import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingMobileCTA from '@/components/FloatingMobileCTA';
import Watermark from '@/components/Watermark';
import { clinicInfo } from '@/data/clinicData';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Saanvi's Laser, Skin & Hair Clinic | Dermatology & Laser Clinic in Hyderabad",
  description: "Saanvi's Laser, Skin & Hair Clinic in Banjara Hills, Hyderabad offers clinical dermatology, acne treatments, PRP hair therapy, laser hair removal, and aesthetic care by Dr. Sandeep G.S.S. Book a consultation.",
  icons: {
    icon: '/images/logo.png',
    shortcut: '/images/logo.png',
    apple: '/images/logo.png',
  },
  keywords: [
    "Dermatologist in Banjara Hills",
    "Skin Clinic Hyderabad",
    "Laser Hair Removal Banjara Hills",
    "Dr Sandeep GSS Dermatologist",
    "PRP Hair Treatment Hyderabad",
    "Acne Scar Treatment Hyderabad",
    "Saanvi Clinic Hyderabad"
  ],
  authors: [{ name: clinicInfo.name }],
  openGraph: {
    title: "Saanvi's Laser, Skin & Hair Clinic | Banjara Hills, Hyderabad",
    description: "Advanced clinical skin, hair & laser care by Dr. Sandeep G.S.S. in Banjara Hills, Hyderabad.",
    url: 'https://saanvisclinic.com',
    siteName: clinicInfo.name,
    images: [
      {
        url: '/images/hero.jpg',
        width: 1200,
        height: 630,
        alt: "Saanvi's Clinic Banjara Hills",
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-[#FAF8F3] text-[#202522] min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1 pb-16 lg:pb-0">{children}</main>
        <Footer />
        <FloatingMobileCTA />
        <Watermark />
      </body>
    </html>
  );
}

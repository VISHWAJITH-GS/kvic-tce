import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import SmoothScrolling from "./components/SmoothScrolling";
import BottomNavCluster from "./components/BottomNavCluster";
import DeferredWidgets from "./components/DeferredWidgets";
import SiteMaintenance from "./components/SiteMaintenance";
import { LanguageProvider } from "./context/LanguageContext";
import { SITE_MAINTENANCE_MODE } from "./maintenance";

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "People's Education Programme · மக்கள் கல்வித் திட்டம் (2026-2027) | KVIC & TCE Madurai",
  description:
    "People's Education Programme - Jointly organized by Khadi and Village Industries Commission (KVIC) & Thiagarajar College of Engineering (TCE), Madurai.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${ibmPlexMono.variable} antialiased`}>
      <head>
        <link rel="preload" as="image" href="/bg.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.cdnfonts.com/css/google-sans" />
        <script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "f02c938088bc4e53841f29ebcd62b663"}'></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=window.location.pathname;if(p==='/'||p===''){document.documentElement.style.backgroundColor='#dfc6ab';}else{document.documentElement.style.backgroundColor='#23150d';}}catch(e){}})()`,
          }}
        />
      </head>
      <body suppressHydrationWarning className={`flex flex-col min-h-screen ${SITE_MAINTENANCE_MODE ? 'native-cursor' : ''}`}>
        {SITE_MAINTENANCE_MODE ? (
          <SiteMaintenance />
        ) : (
          <LanguageProvider>
            <SmoothScrolling>
              <CustomCursor />
              <BottomNavCluster />
              <Navbar />
              <div className="flex-1">{children}</div>
              <Footer />
              <DeferredWidgets />
            </SmoothScrolling>
          </LanguageProvider>
        )}
      </body>
    </html>
  );
}

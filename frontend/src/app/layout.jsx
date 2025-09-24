import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Plant Chat® - Plant-Based Wellness Platform",
  description: "Nourishing the Master Regulator: Real-time, evidence-informed guidance on plant-based wellness.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1" />
        <meta name="description" content="Nourishing the Master Regulator: Real-time, evidence-informed guidance on plant-based wellness." />
        <meta name="keywords" content="plant-based wellness, herbal medicine, AI-driven insights, holistic health" />
        <meta name="author" content="Plant Chat®" />
        <link rel="shortcut icon" type="image/x-icon" href="/images/favicon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Marcellus&family=Sora:wght@100..800&display=swap" rel="stylesheet" />
        <link href="/css/bootstrap.min.css" rel="stylesheet" media="screen" />
        <link rel="stylesheet" href="/css/swiper-bundle.min.css" />
        <link href="/css/all.min.css" rel="stylesheet" media="screen" />
        <link href="/css/animate.css" rel="stylesheet" />
        <link href="/css/custom.css" rel="stylesheet" media="screen" />
        {/* Admin Dashboard CSS */}
        {/* <link href="/admin/css/akoode/bootstrap.min.css" rel="stylesheet" media="screen" />
        <link rel="stylesheet" href="/admin/css/akoode/swiper.min.css" />
        <link href="/admin/css/akoode/fontawesome.css" rel="stylesheet" media="screen" />
        <link href="/admin/css/akoode/animate.css" rel="stylesheet" />
        <link href="/admin/css/main.css" rel="stylesheet" media="screen" />
        <link href="/admin/css/dashbord_navitaion.css" rel="stylesheet" media="screen" />
        <link href="/admin/css/flaticon.css" rel="stylesheet" media="screen" />
        <link href="/admin/css/dashboard-custom.css" rel="stylesheet" media="screen" /> */}
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <script src="/js/bootstrap.min.js"></script>
        <script src="/js/swiper-bundle.min.js"></script>
        <script src="/js/gsap.min.js"></script>
        <script src="/js/ScrollTrigger.min.js"></script>
        <script src="/js/wow.min.js"></script>
        <script src="/js/custom.js"></script>
      </body>
    </html>
  );
}

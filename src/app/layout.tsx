import { ReactNode } from "react";
import { Metadata } from "next";
import { Inconsolata, Inter, Montserrat } from "next/font/google";
import Script from "next/script";

import { ColorProvider } from "@/hooks/useColor";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const inconsolata = Inconsolata({
  subsets: ["latin"],
  variable: "--font-Inconsolata",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const title =
  "Rafael Santana — Senior Full-Stack Developer (React Native & Node.js)";
const description =
  "Senior full-stack developer with 5+ years building production mobile and web products. React Native, TypeScript, Node.js, NestJS, GraphQL, Expo, Jest, DDD, CI/CD, RAG, LangChain, and ERP integration.";
export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Rafael Santana",
    "Senior Full-Stack Developer",
    "React Native",
    "TypeScript",
    "Node.js",
    "NestJS",
    "GraphQL",
    "Expo",
    "Jest",
    "DDD",
    "CI/CD",
    "RAG",
    "LangChain",
    "ERP integration",
  ],
  openGraph: {
    type: "website",
    url: "https://rafaelsantana.dev/",
    title,
    description,
    images: [
      {
        url: "https://rafaelsantana.dev/img/metaTag.png",
        width: 800,
        height: 600,
        alt: "Rafael Santana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [
      {
        url: "https://rafaelsantana.dev/img/metaTag.png",
        width: 800,
        height: 600,
        alt: "Rafael Santana",
      },
    ],
  },
  icons: "/favicon.ico",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;

  return (
    <html lang="en">
      <body
        className={` ${inter.variable} ${inconsolata.variable} ${montserrat.variable} bg-custom bg-background scrollbar bg-cover bg-fixed font-(--font-inter) text-[optimizelegibility]`}
      >
        <ColorProvider>{children}</ColorProvider>
        <Script
          id="clarity-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
         (function(c,l,a,r,i,t,y){
             c[a] = c[a] || function () { (c[a].q = c[a].q || 
             []).push(arguments) };
             t=l.createElement(r);
             t.async=1;
             t.src="https://www.clarity.ms/tag/"+i;
             y=l.getElementsByTagName(r)[0];
             y.parentNode.insertBefore(t,y);
         })(window, document, "clarity", "script", "${clarityId}");`,
          }}
        />
      </body>
    </html>
  );
}

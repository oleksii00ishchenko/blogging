import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";

import "./globals.css";
import { Button } from "@/components/ui/button";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BloggIng",
  description: "Cool and simple blogging platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className={"flex justify-between items-center px-10"}>
          <Image src={"/images/blogging.png"} alt={"Blogging Logo"} width={200} height={100} className='w-[300px]' />
          <Button variant={"link"} size={"lg"} className={"text-2xl"}>Get started</Button>
        </div>
        <main>{children}</main>
      </body>
    </html>
  );
}

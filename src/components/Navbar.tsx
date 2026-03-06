
"use client";

import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "Fleet", href: "#fleet" },
  { name: "Destinations", href: "#destinations" },
  { name: "Book a Car", href: "#booking" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-headline text-2xl font-extrabold tracking-tight text-primary">
              SHIVA <span className="text-foreground">TRAVELS</span>
            </span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href="tel:9307905613">
            <Button className="bg-accent hover:bg-accent/90 text-white flex items-center gap-2 rounded-full font-bold px-4 py-2 text-xs md:text-sm shadow-md">
              <Phone className="h-4 w-4 fill-current" />
              <span>CALL NOW</span>
            </Button>
          </a>
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "fixed inset-0 top-16 z-50 h-screen w-full bg-background transition-transform duration-300 ease-in-out md:hidden",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav className="flex flex-col items-center justify-start pt-10 space-y-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-xl font-semibold text-foreground hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-6">
            <a href="tel:9307905613" onClick={() => setIsOpen(false)}>
              <Button className="bg-accent hover:bg-accent/90 text-white flex items-center gap-2 rounded-full font-bold px-8 py-6 text-lg shadow-lg">
                <Phone className="h-5 w-5 fill-current" />
                <span>Call Directly</span>
              </Button>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

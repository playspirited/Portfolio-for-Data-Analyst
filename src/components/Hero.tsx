import React from "react";
import { Button } from "./ui/button";
import myPhoto from "../images/myphoto.jpg";

export function Hero() {
  // Smooth scroll to section
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl mb-6 font-bold text-gray-900">
            Hello, I'm Abdinasir!
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Data Analyst based in Somalia — transforming data into insights.
          </p>
          <Button
            onClick={() => scrollToSection('contact')}
            variant="outline"
            size="lg"
            className="border-2"
          >
            Contact Me
          </Button>
        </div>
        <div className="w-full flex justify-center">
          <img
            src={myPhoto}
            alt="Abdinasir - Data Analyst"
            className="w-full h-auto max-h-[70vh] object-contain rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}

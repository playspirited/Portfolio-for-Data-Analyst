import { Card } from "./ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Jessica Gordons",
      project: "PRIVATE HOUSE, USA, 2024",
      content: "We decided to approach the construction of our country house very seriously and hired experienced architect. Cooperation with Adam has brought us only positive emotions! From the first minute, we were on the same wavelength, and the results are gorgeous!",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDU4OTg0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Douglas Fenders",
      project: "INTERIOR DESIGN, USA, 2024",
      content: "We did a complete replanning of our apartment and hired Adam for a design project and supervision. It is very pleasant to work and communicate with Adam, he immediately understands our ideas and easily implements them, first in a 3D model, and then live.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBidXNpbmVzc3xlbnwxfHx8fDE3NjA1ODk4NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Sarah Mitchell",
      project: "DATA ANALYTICS, USA, 2024",
      content: "Sarah's analysis completely transformed our marketing strategy. Her insights led to a 40% improvement in our campaign ROI. She has an incredible ability to find patterns in complex data and present them clearly.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwaGVhZHNob3R8ZW58MXx8fHwxNzYwNTg5ODQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Robert Thompson",
      project: "BUSINESS INTELLIGENCE, USA, 2024",
      content: "Working with Sarah was a game-changer for our business. Her predictive models helped us reduce customer churn by 15%, saving us hundreds of thousands in revenue. Highly professional and detail-oriented.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA1ODk4NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const itemsPerPage = 2;
  const maxIndex = Math.max(0, testimonials.length - itemsPerPage);

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + itemsPerPage);

  return (
    <section id="testimonials" className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-5xl mb-6 text-gray-900">Words From My Clients</h2>
          <p className="text-lg text-gray-500">
            Working with each client takes several months. I provide an individual approach and fresh solutions.
          </p>
        </div>

        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next testimonials"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-6 px-12">
            {visibleTestimonials.map((testimonial, index) => (
              <Card key={currentIndex + index} className="p-8 bg-white relative overflow-hidden">
                {/* Decorative Quote Marks */}
                <div className="absolute top-6 right-6 text-gray-200 text-8xl leading-none select-none">
                  "
                </div>

                <div className="relative z-10">
                  {/* Profile Section */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg text-gray-900 mb-1">{testimonial.name}</h3>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">
                        {testimonial.project}
                      </p>
                    </div>
                  </div>

                  {/* Testimonial Content */}
                  <p className="text-gray-500 italic leading-relaxed">
                    «{testimonial.content}»
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex 
                    ? 'bg-gray-900 w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial page ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

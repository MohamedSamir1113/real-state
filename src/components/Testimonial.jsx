import React from "react";
import { testimonialsData, assets } from "../assets/assets";

const TestimonialCard = ({ test }) => (
  <article
    className="w-full max-w-[340px] bg-white shadow-lg rounded-2xl px-8 py-12 text-center"
    aria-label={`Testimonial from ${test.name}`}
  >
    <img
      className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
      src={test.image}
      alt={test.name}
    />

    <h3 className="text-xl font-semibold text-gray-800">{test.name}</h3>
    <p className="text-sm text-gray-500 mb-4">{test.title}</p>

    <div className="flex justify-center gap-1 mb-4">
      {Array.from({ length: test.rating }).map((_, i) => (
        <img key={i} src={assets.star_icon} className="w-5 h-5" alt="star" />
      ))}
    </div>

    <p className="text-gray-600 leading-relaxed">{test.text}</p>
  </article>
);

export const Testimonial = () => {
  return (
    <section className="container mx-auto px-6 md:px-20 lg:px-32 py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
        Customer{" "}
        <span className="underline underline-offset-4 decoration-2 font-normal">
          Testimonials
        </span>
      </h2>

      <p className="text-gray-500 text-center max-w-2xl mx-auto mb-10">
        Real stories from people who found their perfect home with us
      </p>

      {/* Mobile: horizontal snapping */}
      <div className="md:hidden">
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 scrollbar-hide px-4">
          {/* Add left/right padding so first/last item can center on snap */}
          <div className="w-[18px] shrink-0" />
          {testimonialsData.map((test, i) => (
            <div key={i} className="snap-center flex-shrink-0">
              <TestimonialCard test={test} />
            </div>
          ))}
          <div className="w-[18px] shrink-0" />
        </div>
      </div>

      {/* Desktop: centered grid */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {testimonialsData.map((test, i) => (
          <TestimonialCard key={i} test={test} />
        ))}
      </div>
    </section>
  );
};

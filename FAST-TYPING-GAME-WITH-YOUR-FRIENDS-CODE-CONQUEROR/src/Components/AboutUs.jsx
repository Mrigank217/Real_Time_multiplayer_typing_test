// AboutUs.jsx
import React from "react";

const AboutUs = () => {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-indigo-600 mb-4">About Us</h1>
        <p className="text-gray-700 leading-relaxed mb-12">
          This is the About page. Here you can add details about your project—
          who you are, what you do, and why you love doing it.
        </p>

        <div className="grid gap-6 sm:grid-cols-3">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
            <h2 className="text-xl font-semibold mb-2">Our Mission</h2>
            <p className="text-gray-600">
              To build clean, performant applications that delight users.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
            <h2 className="text-xl font-semibold mb-2">Our Vision</h2>
            <p className="text-gray-600">
              Setting the standard for modern web experiences.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow duration-200">
            <h2 className="text-xl font-semibold mb-2">Our Values</h2>
            <p className="text-gray-600">
              Integrity • Collaboration • Innovation • Empathy
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
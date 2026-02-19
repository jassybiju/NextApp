import React from "react";

const Hero = () => {
  return (
    <section className="bg-linear-to-r from-indigo-600 to-purple-600 text-white py-20">
      <div className="max-w-4xl mx-auto text-center px-6">
        <h1 className="text-4xl md:text-5xl text-red-600 font-bold mb-4">
          Welcome to My Blog
        </h1>
        <p className="text-lg opacity-90">
          Tutorials, insights, and modern web development ideas.
        </p>
      </div>
    </section>
  );
};

export default Hero;

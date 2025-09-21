"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100 text-center p-6">
      <h1 className="text-5xl font-extrabold text-purple-700 mb-6 animate-pulse">
        Welcome to a Unique Website
      </h1>
      <p className="text-gray-700 max-w-xl mb-8">
       The cat is a small, graceful, and intelligent animal known for its agility and playful nature. Loved as a pet around the world, cats are independent yet affectionate, often forming strong bonds with their owners. With their sharp senses, soft fur, and charming personalities, cats bring joy, comfort, and companionship to any household.

      </p>
      <img
        src="/cat.jpg"
        alt="Hero"
        className="w-96 h-72 object-cover rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
      />
    </div>
  );
};

export default Home;

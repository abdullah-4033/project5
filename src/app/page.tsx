// src/app/page.tsx
'use client'
import React from 'react'

const Home = () => {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-4xl font-bold mb-6 text-gray-800">
        Welcome to Our Website
      </h2>
      
      <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
        We provide high-quality services to help your business grow. Explore our website to learn more about what we do.
      </p>

      <div className="mb-10">
        <img
          src="profile.jpeg"
          alt="Professional Banner"
          className="mx-auto rounded-lg shadow-lg w-48px max-w-2xl"
        />
      </div>

      <a
        href="/about"
        className="inline-block px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Learn More About Us
      </a>
    </div>
  )
}

export default Home

'use client';

import React from 'react';
import { Quote } from 'lucide-react';

export default function TestimonialsPage() {
  return (
    <div className="text-gray-900 dark:text-gray-100">
      <section className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              What Our Clients Say
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
              Our clients share their experiences across multiple review platforms.
            </p>

            {/* Review Platform Links */}
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              <a
                href="http://localhost:3000/#"
                target="_blank"
                rel="noopener noreferrer"
                className="transform hover:scale-105 transition-all duration-300"
              >
                <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-lg hover:shadow-xl">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    Google
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Reviews
                  </div>
                </div>
              </a>
              <a
                href="http://localhost:3000/#"
                target="_blank"
                rel="noopener noreferrer"
                className="transform hover:scale-105 transition-all duration-300"
              >
                <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-lg hover:shadow-xl">
                  <div className="text-2xl font-bold text-blue-800 mb-1">
                    Facebook
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Reviews
                  </div>
                </div>
              </a>
              <a
                href="http://localhost:3000/#"
                target="_blank"
                rel="noopener noreferrer"
                className="transform hover:scale-105 transition-all duration-300"
              >
                <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-lg hover:shadow-xl">
                  <div className="text-2xl font-bold text-red-600 mb-1">
                    Yelp
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Reviews
                  </div>
                </div>
              </a>
              <a
                href="http://localhost:3000/#"
                target="_blank"
                rel="noopener noreferrer"
                className="transform hover:scale-105 transition-all duration-300"
              >
                <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-lg hover:shadow-xl">
                  <div className="text-2xl font-bold text-blue-700 mb-1">
                    LinkedIn
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Profile
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Generic Testimonial 1 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg relative">
              <Quote className="w-8 h-8 text-red-500 mb-4" />
              <p className="text-gray-600 dark:text-gray-300 mb-6 italic leading-relaxed text-base">
                &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.&rdquo;
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                  C
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Customer A
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Satisfied Homeowner
                  </p>
                </div>
              </div>
            </div>

            {/* Generic Testimonial 2 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg relative">
              <Quote className="w-8 h-8 text-red-500 mb-4" />
              <p className="text-gray-600 dark:text-gray-300 mb-6 italic leading-relaxed text-base">
                &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.&rdquo;
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                  C
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Customer B
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Dream Home Buyer
                  </p>
                </div>
              </div>
            </div>

            {/* Generic Testimonial 3 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg relative">
              <Quote className="w-8 h-8 text-red-500 mb-4" />
              <p className="text-gray-600 dark:text-gray-300 mb-6 italic leading-relaxed text-base">
                &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.&rdquo;
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                  C
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Customer C
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    First Time Buyer
                  </p>
                </div>
              </div>
            </div>

            {/* Generic Testimonial 4 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg relative">
              <Quote className="w-8 h-8 text-red-500 mb-4" />
              <p className="text-gray-600 dark:text-gray-300 mb-6 italic leading-relaxed text-base">
                &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.&rdquo;
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                  C
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Customer D
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Satisfied Client
                  </p>
                </div>
              </div>
            </div>

            {/* Generic Testimonial 5 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg relative">
              <Quote className="w-8 h-8 text-red-500 mb-4" />
              <p className="text-gray-600 dark:text-gray-300 mb-6 italic leading-relaxed text-base">
                &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.&rdquo;
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                  C
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Customer E
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Long-term Client
                  </p>
                </div>
              </div>
            </div>

            {/* Generic Testimonial 6 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg relative">
              <Quote className="w-8 h-8 text-red-500 mb-4" />
              <p className="text-gray-600 dark:text-gray-300 mb-6 italic leading-relaxed text-base">
                &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.&rdquo;
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                  C
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Customer F
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Repeat Client
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional testimonials in compact format */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg">
              <p className="text-gray-600 dark:text-gray-300 text-sm italic mb-3">
                &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.&rdquo;
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                - Customer G
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg">
              <p className="text-gray-600 dark:text-gray-300 text-sm italic mb-3">
                &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.&rdquo;
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                - Customer H
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg">
              <p className="text-gray-600 dark:text-gray-300 text-sm italic mb-3">
                &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.&rdquo;
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                - Customer I
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Ready to join our family of satisfied homeowners?
            </p>
            <a
              href="http://localhost:3000/#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-red-600 to-yellow-500 text-white px-8 py-3 rounded-full font-semibold hover:from-red-700 hover:to-yellow-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Start Your Application
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

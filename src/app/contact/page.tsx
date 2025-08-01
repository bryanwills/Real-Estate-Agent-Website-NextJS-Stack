'use client';

import React from 'react';
import { Phone, Mail, MapPin, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="text-gray-900 dark:text-gray-100">
      <section className="py-20 lg:py-32 pb-32 bg-gradient-to-br from-red-600 via-red-500 to-yellow-500 dark:from-red-800 dark:via-red-700 dark:to-yellow-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white">
              Ready to Get Started?
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Get your free consultation and see why our clients have
              trusted us with their real estate needs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* ActiveCampaign Form Integration */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-xl flex flex-col justify-center">
              <h3 className="text-3xl text-center font-bold mb-6 text-white">
                Get Your Free Consultation
              </h3>

              {/* Generic Contact Form */}
              <div className="bg-white rounded-xl p-6 shadow-lg" style={{ minHeight: '890px' }}>
                <form action="#" method="POST" className="space-y-6 h-full flex flex-col">
                  <div className="space-y-6 flex-grow">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base"
                        placeholder="Enter your first name"
                      />
                    </div>

                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base"
                        placeholder="Enter your last name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base"
                        placeholder="Enter your email address"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base"
                        placeholder="Enter your phone number"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={8}
                        required
                        placeholder="Tell us about your real estate needs, questions, or how we can help you..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Please verify your request *
                      </label>
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id="captcha"
                          name="captcha"
                          required
                          className="h-5 w-5 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                        />
                        <label htmlFor="captcha" className="text-sm text-gray-600">
                          I am not a robot
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-6">
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-red-600 to-yellow-500 text-white py-4 px-6 rounded-md font-semibold hover:from-red-700 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105 text-lg"
                    >
                      Submit Request
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className="text-white">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 mb-8">
                <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-yellow-300 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">Serving:</p>
                      <p className="text-white/90">
                        Multiple states
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-yellow-300 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">Phone:</p>
                      <a
                        href="tel:+15551234567"
                        className="text-white/90 hover:text-yellow-300 transition-colors"
                      >
                        (555) 123-4567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="w-6 h-6 text-yellow-300 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">Email:</p>
                      <a
                        href="mailto:info@yourrealestate.com"
                        className="text-white/90 hover:text-yellow-300 transition-colors"
                      >
                        info@yourrealestate.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <CheckCircle className="w-6 h-6 text-yellow-300 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">NMLS License</p>
                      <p className="text-white/90">1234567</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-yellow-300 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">Office Address</p>
                      <p className="text-white/90">
                        123 Main Street
                        <br />
                        Your City, ST 12345
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 bg-white/10 backdrop-blur-md rounded-xl p-6">
                <h4 className="text-xl font-bold mb-4">
                  Why Choose Real Estate Pro Over Banks?
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                    <span className="text-white/90">Licensing required</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                    <span className="text-white/90">Extensive experience</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                    <span className="text-white/90">Specialized knowledge</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                    <span className="text-white/90">
                      Creative problem solving
                    </span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                    <span className="text-white/90">Always accessible</span>
                  </li>
                </ul>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8">
                <h4 className="text-xl font-bold mb-4">Our Location</h4>
                <div className="rounded-xl overflow-hidden shadow-lg bg-gray-200 dark:bg-gray-700">
                  <div className="h-[300px] flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 dark:text-gray-300 text-lg font-medium mb-2">
                        Map Location
                      </p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">
                        Replace with your Google Maps API key and location
                      </p>
                      <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                          Google Maps API Key: GOOGLE_MAPS_API_KEY
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-mono mt-1">
                          Location: Replace with your address or coordinates
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

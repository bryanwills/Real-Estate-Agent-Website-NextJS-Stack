import React from 'react';
import {
  Facebook,
  Linkedin,
  Star,
  MessageCircle,
  ThumbsUp,
} from 'lucide-react';

const socials = [
  {
    id: 'google-reviews',
    href: '#',
    icon: <Star className="h-6 w-6" />,
    alt: 'Google Reviews',
  },
  {
    id: 'facebook',
    href: '#',
    icon: <Facebook className="h-6 w-6" />,
    alt: 'Facebook Reviews',
  },
  {
    id: 'angies-list',
    href: '#',
    icon: <ThumbsUp className="h-6 w-6" />,
    alt: "Angie's List Reviews",
  },
  {
    id: 'linkedin',
    href: '#',
    icon: <Linkedin className="h-6 w-6" />,
    alt: 'LinkedIn',
  },
  {
    id: 'yelp',
    href: '#',
    icon: <MessageCircle className="h-6 w-6" />,
    alt: 'Yelp Reviews',
  },
];

export default function SiteFooter() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-4">
        <div className="flex gap-4 mb-4 md:mb-0">
          {socials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-yellow-400 transition-colors duration-200"
              aria-label={social.alt}
            >
              {social.icon}
            </a>
          ))}
        </div>
        <div className="text-center text-sm">
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-yellow-400 mr-2 transition-colors duration-200"
          >
            Privacy Policy
          </a>
          &copy; <span id="year">{new Date().getFullYear()}</span> Real Estate Pro. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

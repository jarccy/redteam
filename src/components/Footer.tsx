import React from "react";
import { ChefHat, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <ChefHat className="h-8 w-8 text-red-500" />
              <span className="text-2xl font-bold">Savoria</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Where culinary artistry meets exceptional dining. Experience the
              finest ingredients transformed into unforgettable flavors that
              celebrate the art of cooking.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-red-500 transition-colors duration-300"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-red-500 transition-colors duration-300"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-red-500 transition-colors duration-300"
              >
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                "Home",
                "Featured Dishes",
                "About Us",
                "Full Menu",
                "Reservations",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-red-500 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-gray-300">
              <p>123 Culinary Street</p>
              <p>Gourmet District, City 12345</p>
              <p className="mt-4">Phone: +1 (555) 123-4567</p>
              <p>Email: info@savoria.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Savoria Restaurant. All rights reserved. Crafted with passion
            for culinary excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

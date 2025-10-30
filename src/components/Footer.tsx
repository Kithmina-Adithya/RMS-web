import React from "react";
import { Linkedin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import logo from "@/assets/orel-logo.png"; // ✅ Import your logo image

export default function Footer() {
  return (
    <footer className="bg-black text-white py-8 md:py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Social Handles Section */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6 tracking-wider">
            CHECK OUT OUR SOCIAL HANDLES
          </h2>
          <div className="flex items-center justify-center gap-2 mb-8 md:mb-12">
            <div className="h-0.5 w-12 md:w-16 bg-red-600"></div>
            <svg
              className="w-3 h-3 md:w-4 md:h-4 text-red-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 14l-6-6h12l-6 6z" />
            </svg>
            <div className="h-0.5 w-12 md:w-16 bg-red-600"></div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center items-center gap-4 md:gap-6 lg:gap-8 flex-wrap">
            <div className="text-center">
              <a
                href="https://www.linkedin.com/company/orelit/posts/?feedView=all"
                className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-red-600 hover:bg-red-700 transition-colors mb-3"
                target="_blank"
              >
                <Linkedin className="w-6 h-6 md:w-9 md:h-9" />
              </a>
              <p className="text-xs md:text-sm font-medium">LinkedIn</p>
            </div>

            <div className="text-center">
              <a
                href="https://www.facebook.com/0relit/"
                target="_blank"
                className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-red-600 hover:bg-red-700 transition-colors mb-3"
              >
                <Facebook className="w-6 h-6 md:w-9 md:h-9" />
              </a>
              <p className="text-xs md:text-sm font-medium">Facebook</p>
            </div>

            <div className="text-center">
              <a
                href="https://www.instagram.com/orel_it?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-red-600 hover:bg-red-700 transition-colors mb-3"
              >
                <Instagram className="w-6 h-6 md:w-9 md:h-9" />
              </a>
              <p className="text-xs md:text-sm font-medium">Instagram</p>
            </div>

            <div className="text-center">
              <a
                href="https://x.com/ORELITofficial"
                target="_blank"
                className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-red-600 hover:bg-red-700 transition-colors mb-3"
              >
                <Twitter className="w-6 h-6 md:w-9 md:h-9" />
              </a>
              <p className="text-xs md:text-sm font-medium">X</p>
            </div>

            <div className="text-center">
              <a
                href="https://www.youtube.com/@ORELIT"
                target="_blank"
                className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-red-600 hover:bg-red-700 transition-colors mb-3"
              >
                <Youtube className="w-6 h-6 md:w-9 md:h-9" />
              </a>
              <p className="text-xs md:text-sm font-medium">YouTube</p>
            </div>
          </div>
        </div>

        {/* ✅ Logo and Tagline */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center mb-3">
            <img
              src={logo}
              alt="OREL IT Logo"
              className="h-12 md:h-16 w-auto object-contain"
            />
          </div>
          <p className="text-gray-300 text-base md:text-lg">
            Leveraging technology to empower humanity.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-4 md:pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm">
            <p className="text-gray-400 text-center md:text-left">
              © 2025 OREL IT. All rights reserved.{" "}
              <a href="https://orelit.com/privacy-policy/" className="hover:text-white transition-colors" target="_blank">
                Privacy Policy
              </a>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 text-center md:text-left">
              <p>
                <span className="text-red-600">mail:</span>{" "}
                <a
                  href="mailto:sales@orelit.com"
                  className="hover:text-red-600 transition-colors"
                >
                  careers@orelit.com
                </a>
              </p>
              <p>
                <span className="text-red-600">Phone:</span>{" "}
                <a
                  href="tel:+94707023213"
                  className="hover:text-red-600 transition-colors"
                >
                  +94 707 023 213
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

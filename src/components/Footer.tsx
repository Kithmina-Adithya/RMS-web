import React from "react";
import { Linkedin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import logo from "@/assets/orel-logo.jpg"; // ✅ Import your logo image

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        {/* Social Handles Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-wider">
            CHECK OUT OUR SOCIAL HANDLES
          </h2>
          <div className="flex items-center justify-center gap-2 mb-12">
            <div className="h-0.5 w-16 bg-red-600"></div>
            <svg
              className="w-4 h-4 text-red-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 14l-6-6h12l-6 6z" />
            </svg>
            <div className="h-0.5 w-16 bg-red-600"></div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center items-center gap-8 flex-wrap">
            <div className="text-center">
              <a
                href="https://www.linkedin.com/company/orelit/posts/?feedView=all"
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 transition-colors mb-3"
                target="_blank"
              >
                <Linkedin className="w-9 h-9" />
              </a>
              <p className="text-sm font-medium">LinkedIn</p>
            </div>

            <div className="text-center">
              <a
                href="https://www.facebook.com/0relit/"
                target="_blank"
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 transition-colors mb-3"
              >
                <Facebook className="w-9 h-9" />
              </a>
              <p className="text-sm font-medium">Facebook</p>
            </div>

            <div className="text-center">
              <a
                href="https://www.instagram.com/orel_it?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 transition-colors mb-3"
              >
                <Instagram className="w-9 h-9" />
              </a>
              <p className="text-sm font-medium">Instagram</p>
            </div>

            <div className="text-center">
              <a
                href="https://x.com/ORELITofficial"
                target="_blank"
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 transition-colors mb-3"
              >
                <Twitter className="w-9 h-9" />
              </a>
              <p className="text-sm font-medium">X</p>
            </div>

            <div className="text-center">
              <a
                href="https://www.youtube.com/@ORELIT"
                target="_blank"
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 transition-colors mb-3"
              >
                <Youtube className="w-9 h-9" />
              </a>
              <p className="text-sm font-medium">YouTube</p>
            </div>
          </div>
        </div>

        {/* ✅ Logo and Tagline */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-3">
            <img
              src={logo}
              alt="OREL IT Logo"
              className="h-16 w-auto object-contain" // adjust as needed
            />
          </div>
          <p className="text-gray-300 text-lg">
            Leveraging technology to empower humanity.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-gray-400">
              © 2025 OREL IT. All rights reserved.{" "}
              <a href="https://orelit.com/privacy-policy/" className="hover:text-white transition-colors" target="_blank">
                Privacy Policy
              </a>
            </p>
            <div className="flex gap-6">
              <p>
                <span className="text-red-600">mail:</span>{" "}
                <a
                  href="mailto:sales@orelit.com"
                  className="hover:text-red-600 transition-colors"
                >
                  sales@orelit.com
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

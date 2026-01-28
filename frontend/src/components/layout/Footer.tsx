import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  MapPin,
  Phone,
  Mail,
  Clock,
  Shield,
} from "lucide-react";
import { motion } from "framer-motion";
export function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-dark via-dark to-black text-white pt-20 pb-8 overflow-hidden">
      {/* Animated Wave Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-12"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="currentColor"
            className="text-white"
            initial={{
              pathLength: 0,
            }}
            animate={{
              pathLength: 1,
            }}
            transition={{
              duration: 2,
              ease: "easeInOut",
            }}
          />
        </svg>
      </div>

      {/* Floating Background Elements */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 bg-accent/5 rounded-full blur-3xl"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"
        animate={{
          y: [0, 20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <div className="flex items-center gap-2 mb-6">
              <motion.div
                className="bg-primary text-white font-bold text-xl p-2 rounded-sm"
                whileHover={{
                  rotate: 5,
                  scale: 1.05,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
              >
                NMF
              </motion.div>
              <div className="flex flex-col">
                <span className="font-bold text-white text-lg leading-none">
                  NEW <span className="text-yellow-500">M</span>ALLIKA
                </span>
                <span className="text-xs text-gray-400 tracking-wider">
                  FURNITURE & ELECTONICS
                </span>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Your trusted partner for premium furniture and electronics in
              Pannala. Quality products, reliable service, and competitive
              prices since our inception.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                className="text-gray-400 hover:text-accent transition-colors"
                whileHover={{
                  scale: 1.2,
                  rotate: 5,
                }}
                whileTap={{
                  scale: 0.9,
                }}
              >
                <Facebook className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-400 hover:text-accent transition-colors"
                whileHover={{
                  scale: 1.2,
                  rotate: -5,
                }}
                whileTap={{
                  scale: 0.9,
                }}
              >
                <Instagram className="h-5 w-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: 0.1,
            }}
          >
            <h3 className="text-lg font-semibold mb-6 text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                {
                  to: "/",
                  label: "Home",
                },
                {
                  to: "/shop",
                  label: "Shop All",
                },
                {
                  to: "/promotions",
                  label: "Promotions",
                },
                {
                  to: "/about",
                  label: "About Us",
                },
                {
                  to: "/contact",
                  label: "Contact Us",
                },
              ].map((link, index) => (
                <motion.li
                  key={link.to}
                  initial={{
                    opacity: 0,
                    x: -10,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: 0.1 * index,
                  }}
                >
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-accent transition-colors inline-block hover:translate-x-1 duration-200"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Customer Service */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
          >
            <h3 className="text-lg font-semibold mb-6 text-white">
              Customer Service
            </h3>
            <ul className="space-y-3">
              {[
                {
                  to: "/privacy",
                  label: "Privacy Policy",
                },
                {
                  to: "/terms",
                  label: "Terms & Conditions",
                },
                {
                  label: "Warranty Information",
                },
                {
                  label: "Delivery Information",
                },
              ].map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{
                    opacity: 0,
                    x: -10,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: 0.1 * index,
                  }}
                >
                  {link.to ? (
                    <Link
                      to={link.to}
                      className="text-gray-400 hover:text-accent transition-colors inline-block hover:translate-x-1 duration-200"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <span className="text-gray-400">{link.label}</span>
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: 0.3,
            }}
          >
            <h3 className="text-lg font-semibold mb-6 text-white">Visit Us</h3>
            <ul className="space-y-4">
              <motion.li
                className="flex items-start gap-3 text-gray-400"
                whileHover={{
                  x: 5,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
              >
                <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span>
                  No. 95, Negombo Road,
                  <br />
                  Pannala, Sri Lanka
                </span>
              </motion.li>
              <motion.li
                className="flex items-center gap-3 text-gray-400"
                whileHover={{
                  x: 5,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
              >
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <span>+94 77 123 4567</span>
              </motion.li>
              <motion.li
                className="flex items-center gap-3 text-gray-400"
                whileHover={{
                  x: 5,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
              >
                <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                <span>info@mallikafurniture.lk</span>
              </motion.li>
              <motion.li
                className="flex items-start gap-3 text-gray-400"
                whileHover={{
                  x: 5,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
              >
                <Clock className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span>
                  Open 7 Days
                  <br />
                  9:00 AM - 7:00 PM
                </span>
              </motion.li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-gray-800 pt-8"
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.4,
          }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-500 text-sm mb-2">
                &copy; {new Date().getFullYear()} Mallika Furniture Store. All
                rights reserved.
              </p>

              <motion.p
                className="text-gray-500 text-xs"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                Designed & Developed by{" "}
                <a
                  href="https://webcoreex.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-accent hover:text-primary transition-all duration-300 inline-block hover:-translate-y-0.5"
                >
                  Web Core EX 
                </a>
              </motion.p>
            </div>

            {/* Admin Panel Link */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.6,
              }}
            >
              <Link to="/admin">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(0, 71, 171, 0.3)",
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-lg text-primary text-sm font-medium transition-colors"
                >
                  <Shield className="h-4 w-4" />
                  <span>Admin Panel</span>
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

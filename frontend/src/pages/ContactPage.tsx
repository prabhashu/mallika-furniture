import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { TextArea } from "../components/ui/TextArea";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      alert("Thank you for your message. We will get back to you soon!");
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Background */}
      <div className="bg-slate-900 text-white py-20 pb-32">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Have a question about our furniture or electronics? Visit our
            showroom in Pannala or drop us a message below.
          </p>
        </motion.div>
      </div>

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 pb-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 shadow-2xl rounded-2xl overflow-hidden">
          {/* Left Side: Contact Information (Dark Theme) */}
          <motion.div
            className="bg-slate-800 text-white p-10 lg:col-span-1 relative overflow-hidden"
            variants={itemVariants}
          >
            {/* Decorative Circle */}
            <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white opacity-5 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-primary opacity-10 rounded-full blur-2xl"></div>

            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              {/* ✅ Changed color to yellow-400 */}
              <MessageSquare className="h-6 w-6 text-yellow-400" />
              Contact Information
            </h2>

            <p className="text-gray-300 mb-10 text-sm leading-relaxed">
              Fill up the form and our team will get back to you within 24
              hours.
            </p>

            <div className="space-y-8 relative z-10">
              <div className="flex items-start gap-4">
                {/* ✅ Changed container bg and icon text color */}
                <div className="bg-yellow-400/10 p-3 rounded-lg text-yellow-400">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Call Us</h3>
                  <p className="text-gray-300 text-sm mt-1">+94 77 123 4567</p>
                  <p className="text-gray-400 text-xs mt-1">Mon-Sun 9am-7pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                 {/* ✅ Changed container bg and icon text color */}
                <div className="bg-yellow-400/10 p-3 rounded-lg text-yellow-400">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Email Us</h3>
                  <p className="text-gray-300 text-sm mt-1">
                    info@mallikafurniture.lk
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                 {/* ✅ Changed container bg and icon text color */}
                <div className="bg-yellow-400/10 p-3 rounded-lg text-yellow-400">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Visit Us</h3>
                  <p className="text-gray-300 text-sm mt-1 whitespace-pre-line">
                    No. 95, Negombo Road, Pannala, Sri Lanka
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                 {/* ✅ Changed container bg and icon text color */}
                <div className="bg-yellow-400/10 p-3 rounded-lg text-yellow-400">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Working Hours</h3>
                  <p className="text-gray-300 text-sm mt-1">
                    Open 7 Days a Week
                    <br />
                    9:00 AM - 7:00 PM
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Message Form (Light Theme) */}
          <motion.div
            className="bg-white p-10 lg:col-span-2"
            variants={itemVariants}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Your Name" placeholder="John Doe" required />
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="077 123 4567"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="john@example.com"
                  required
                />
                <div>
                  <label
                    htmlFor="inquiry-type"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="inquiry-type"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all bg-white"
                  >
                    <option value="furniture">Furniture Inquiry</option>
                    <option value="electronics">Electronics Inquiry</option>
                    <option value="order_status">Order Status</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <TextArea
                label="Message"
                placeholder="How can we help you today?"
                rows={5}
                required
              />

              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  size="lg"
                  className="min-w-[150px]"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Message <Send className="h-4 w-4" />
                    </span>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div className="mt-16" variants={itemVariants}>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4 px-2">
              Find us on Google Maps
            </h3>
            <div className="w-full h-96 rounded-xl overflow-hidden shadow-inner bg-gray-100 relative">
              <iframe
                src="https://maps.google.com/maps?q=Mallika+Furniture+Store+Pannala&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mallika Furniture Location"
              ></iframe>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
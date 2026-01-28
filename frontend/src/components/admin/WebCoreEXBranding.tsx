import React from 'react';
import { HelpCircle, Phone, Mail } from 'lucide-react';
export function WebCoreEXBranding() {
  return (
    <div className="bg-dark text-white rounded-xl p-8 shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 p-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-primary rounded-lg">
            <HelpCircle className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-xl font-bold">Need Technical Help?</h2>
        </div>

        <p className="text-gray-300 mb-8 max-w-2xl">
          Your website is managed by{' '}
          <span className="font-bold text-white">Web Core EX</span>. If you face
          any critical errors or need a new feature, contact your Technical
          Director.
        </p>

        <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                Technical Director
              </p>
              <p className="text-lg font-bold">Prabhashu Samarakkodi</p>
              <p className="text-sm text-primary-300">Web Core EX Agency</p>
            </div>

            <div className="space-y-2">
              <a
                href="https://wa.me/94771234567"
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">

                <Phone className="h-4 w-4" />
                <span>+94 77 XXX XXXX</span>
              </a>
              <a
                href="mailto:contact@webcoreex.com"
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">

                <Mail className="h-4 w-4" />
                <span>contact@webcoreex.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>);

}
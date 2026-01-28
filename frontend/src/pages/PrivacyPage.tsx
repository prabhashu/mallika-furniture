import React from 'react';
export function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Privacy Policy for Mallika Furniture Store
      </h1>

      <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
        <p>At Mallika Furniture Store, we value your trust.</p>

        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            Data Collection
          </h3>
          <p>
            We collect your name, phone number, and delivery address strictly to
            process your orders.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            Payment Security
          </h3>
          <p>
            We do not store your credit card details. All online payments are
            processed securely via PayHere/WebXPay.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            Third Parties
          </h3>
          <p>
            We never sell your data. Your contact details are shared only with
            our delivery team to ensure your items reach you safely.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Cookies</h3>
          <p>
            We use cookies to remember your cart items and improve your shopping
            experience.
          </p>
        </section>
      </div>
    </div>);

}
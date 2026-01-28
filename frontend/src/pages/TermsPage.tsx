import React from 'react';
export function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Terms & Conditions
      </h1>

      <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
        <p>
          By purchasing from Mallika Furniture Store, you agree to the
          following:
        </p>

        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            Delivery & Access
          </h3>
          <p>
            Delivery fees are calculated based on distance from Pannala.
            Customers must ensure that large items (like wardrobes) can fit
            through their doors and staircases. We are not responsible if an
            item does not fit into your room.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            Furniture Warranty
          </h3>
          <p>
            We provide a 5 Year Warranty on wooden frames and structures against
            insect attacks and manufacturing defects. Fabric, leather, and foam
            wear-and-tear are not covered.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            Electronics Warranty
          </h3>
          <p>
            All electronic items come with the standard Agent Warranty (e.g.,
            Innovex, Damro, Singer). Warranty claims for electronics must be
            directed to the respective service centers using the warranty card
            provided.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Returns</h3>
          <p>
            Goods once sold are not returnable unless there is a manufacturing
            defect reported within 24 hours of delivery.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            Cancellations
          </h3>
          <p>
            Orders can be cancelled within 24 hours of placement for a full
            refund.
          </p>
        </section>
      </div>
    </div>);

}
import React from "react";

// Reusable component that accepts a "products" prop
const ProductCards = ({ products, sectionTitle }) => {
  return (
    <section className="max-x mx-auto px-4 py-12">
      {/* Optional Section Title */}
      {sectionTitle && (
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-8">
          {sectionTitle}
        </h2>
      )}

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="text-center bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[560px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <h3 className="mt-4 text-base font-medium">{product.name}</h3>
            <p className="">{product.price}</p>
           
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductCards;


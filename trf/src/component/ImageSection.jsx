import React from "react";

const ImageSection = ({ images, title, }) => {
  return (
    <section className=" mx-auto ">
      <div className="">
        {images.map((item, index) => (
          <div
            key={index}
            className="relative overflow-hidden group cursor-pointer"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-auto "
            />

            {/* Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-white text-3xl font-semibold">{item.title}</h2>
              
            </div>

            {/* Optional Section Title (top-level) */}
            {title && index === 0 && (
              <div className="absolute top-4 left-4 bg-black/40 px-3 py-1 rounded-md text-white text-sm uppercase tracking-wider">
                {title}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ImageSection;

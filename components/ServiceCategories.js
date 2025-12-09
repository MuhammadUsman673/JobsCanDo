// components/ServiceCategories.js
'use client';

import Image from 'next/image';

export default function ServiceCategories() {
  const categories = [
    {
      title: "Home Improvement",
      services: [
        { name: "AC Installation", image: "/cat1.jpg" },
        { name: "Carpentry", image: "/cat2.jpg" },
        { name: "Painting & Decorating", image: "/cat3.jpg" }
      ]
    },
    {
      title: "Food & Drinks",
      services: [
        { name: "Private Chef - At Home", image: "/cat4.jpg" },
        { name: "Event Catering Services", image: "/cat5.jpg" },
        { name: "Barista - Coffee", image: "/cat6.jpg" }
      ]
    },
    {
      title: "Education",       
      services: [
        { name: "Maths and Science", image: "/cat7.jpg" },
        { name: "Languages", image: "/cat8.jpg" },
        { name: "Religious", image: "/cat9.jpg" }
      ]
    },
    {
      title: "Wellness",
      services: [
        { name: "Yoga", image: "/cat10.jpg" },
        { name: "Massage", image: "/cat11.jpg" },
        { name: "In-Home Fitness", image: "/cat12.jpg" }
      ]
    },
    {
      title: "Most Popular Categories",
      services: [
        { name: "Fly Ash Bricks", image: "/cat13.jpg" },
        { name: "DJ", image: "/cat14.jpg" },
        { name: "Plumber", image: "/cat15.jpg" }
      ]
    }
  ];

  const handleServiceClick = (serviceName) => {
    console.log('Selected service:', serviceName);
    // Add your navigation logic here
  };

  return (
    <section className="w-full px-6 md:px-12 lg:px-20 py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {categories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-12">
            {/* Category Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                {category.title}
              </h2>
              <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors duration-300">
                See All →
              </button>
            </div>

            {/* Service Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.services.map((service, serviceIndex) => (
                <div
                  key={serviceIndex}
                  onClick={() => handleServiceClick(service.name)}
                  className="relative group cursor-pointer rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Image Container */}
                  <div className="relative h-56 w-full bg-gray-200">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </div>

                  {/* Service Name */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-semibold text-lg">
                      {service.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
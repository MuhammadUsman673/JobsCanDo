'use client';

export default function TopCategories() {
  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">

        {/* Left Section */}
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-2 sm:mb-3">Top Categories</h2>
          <p className="text-gray-500 text-base sm:text-lg">
            See some of our most popular categories in your area
          </p>
        </div>

        {/* Middle Section (Groups) */}
        <div className="flex flex-col space-y-4 sm:space-y-5 lg:space-y-6 text-gray-700">
          {["A - D", "E - G", "H - P", "Q - Z"].map((label, i) => (
            <div key={i} className="flex flex-col">
              <span className="font-medium text-sm sm:text-base">{label}</span>
              <hr className="border-gray-200 mt-2 sm:mt-3" />
            </div>
          ))}

          {["Home Services", "Vehicle Booking", "Logistics", "Market Place"].map((label, i) => (
            <div key={i} className="flex flex-col">
              <span className="font-medium text-sm sm:text-base">{label}</span>
              <hr className="border-gray-200 mt-2 sm:mt-3" />
            </div>
          ))}
        </div>

        {/* Right Section (Service Items) */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-3 sm:gap-y-4 text-gray-700 text-xs sm:text-sm">
          {[
            "AC Installation & Repair",
            "Appliance Repair",
            "Auto Detailing",
            "Auto Mechanic",
            "Architecture & Design",
            "Barber & Grooming",
            "Beauty Salon Services",
            "Building Maintenance",
            "Babysitting",
            "Bathroom Cleaning",
            "Carpenter Services",
            "Car Wash",
            "Cleaning Services",
            "Computer & Laptop Repair",
            "Cook / Chef Services",
            "Decoration Services",
            "Deep Cleaning",
            "Driving Instructor",
            "Dry Cleaning & Laundry",
            "Delivery Services"
          ].map((item, i) => (
            <span key={i} className="hover:text-black cursor-pointer transition whitespace-nowrap">
              {item}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
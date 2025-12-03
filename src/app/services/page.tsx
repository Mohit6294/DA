import { ServiceCard } from "@/components/ui/ServiceCard";
import { SERVICES } from "@/lib/constants";

export const metadata = {
  title: "Services - Data Analytics",
  description: "Our comprehensive data analysis and reporting services",
};

export default function Services() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive data analysis solutions tailored to your business needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Breakdown */}
      <section className="bg-white dark:bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Service Details
          </h2>

          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className={`mb-12 pb-12 ${
                idx !== SERVICES.length - 1 ? "border-b border-gray-200 dark:border-gray-800" : ""
              }`}
            >
              <div className="flex items-start gap-6 mb-6">
                <div className="text-5xl">{service.icon}</div>
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300">
                    {service.description}
                  </p>
                </div>
              </div>
              <div className="ml-20">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Key Features:
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {service.features.map((feature, fidx) => (
                    <li
                      key={fidx}
                      className="flex items-center text-gray-600 dark:text-gray-300"
                    >
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Expertise",
                description:
                  "8+ years of experience in data analysis and business intelligence",
              },
              {
                title: "Customized Solutions",
                description:
                  "Tailored approach to meet your specific business requirements",
              },
              {
                title: "Quick Turnaround",
                description: "Efficient delivery without compromising on quality",
              },
              {
                title: "24/7 Support",
                description:
                  "Ongoing support and maintenance for all implemented solutions",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-900 p-6 rounded-lg border border-blue-100 dark:border-blue-900"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

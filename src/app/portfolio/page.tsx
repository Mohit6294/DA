import { CASE_STUDIES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Portfolio - Data Analytics",
  description: "Our case studies and portfolio of completed projects",
};

export default function Portfolio() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Our Portfolio</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Real-world success stories and case studies showcasing our expertise
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {CASE_STUDIES.map((caseStudy, idx) => (
            <div
              key={caseStudy.id}
              className={`mb-16 pb-16 ${
                idx !== CASE_STUDIES.length - 1
                  ? "border-b border-gray-200 dark:border-gray-800"
                  : ""
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {caseStudy.title}
                  </h3>
                  <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-6">
                    {caseStudy.industry} Industry
                  </p>

                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Challenge:</h4>
                    <p className="text-gray-600 dark:text-gray-300">{caseStudy.challenge}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Solution:</h4>
                    <p className="text-gray-600 dark:text-gray-300">{caseStudy.solution}</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                      Technologies:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {caseStudy.technologies.map((tech, tidx) => (
                        <span
                          key={tidx}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="relative h-48 bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden">
                    <img
                      src={caseStudy.images.before}
                      alt="Before"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 bg-gray-800 text-white px-2 py-1 rounded text-xs font-semibold">
                      Before
                    </div>
                  </div>
                  <div className="relative h-48 bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden">
                    <img
                      src={caseStudy.images.after}
                      alt="After"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold">
                      After
                    </div>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-8">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Results:</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {caseStudy.results.map((result, ridx) => (
                    <li key={ridx} className="flex items-start gap-3">
                      <span className="inline-block w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                        ✓
                      </span>
                      <span className="text-gray-700 dark:text-gray-300">{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard Gallery */}
      <section className="bg-white dark:bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Sample Dashboards & Reports
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Sales Performance Dashboard",
                description: "Real-time sales metrics with regional breakdown",
              },
              {
                title: "Customer Retention Report",
                description: "Automated monthly customer analysis and trends",
              },
              {
                title: "Financial Overview",
                description: "Consolidated financial metrics and forecasting",
              },
              {
                title: "Operational KPIs",
                description: "Key performance indicators across all departments",
              },
            ].map((dashboard, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {dashboard.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {dashboard.description}
                </p>
                <div className="h-40 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg flex items-center justify-center border border-dashed border-blue-300 dark:border-blue-700">
                  <span className="text-gray-500 dark:text-gray-400 text-sm">
                    Dashboard Preview
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready for a Similar Success Story?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's discuss how we can transform your data into actionable insights
          </p>
          <Button className="bg-white text-blue-600 hover:bg-gray-100">
            Start Your Project
          </Button>
        </div>
      </section>
    </div>
  );
}

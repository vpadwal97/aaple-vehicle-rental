import { siteConfig } from "@/config/site";


export default function Services() {
  return (
    <section id="services" className="p-10 max-w-6xl mx-auto bg-gray-50 dark:bg-gray-900">
      <h2 className="text-2xl font-bold mb-6">Services</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {siteConfig.services.map((s) => (
          <div key={s.id} className="p-4 border rounded shadow-sm bg-white dark:bg-gray-800 dark:border-gray-700">
            {s.name}
          </div>
        ))}
      </div>
    </section>
  )
}
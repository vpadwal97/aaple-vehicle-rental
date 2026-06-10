import { siteConfig } from "@/config/site";


export default function Vehicles() {
  return (
    <section id="vehicles" className="p-10 bg-gray-100 dark:bg-gray-950">
      <section id="vehicles" className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Our Vehicles</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {siteConfig.vehicles.map((v) => (
            <div
              key={v.name}
              className="p-4 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded shadow"
            >
              <div className="h-40 bg-gray-200 mb-3 flex items-center justify-center">
                Image Placeholder
              </div>
              <h3 className="font-bold">{v.name}</h3>
              <p className="text-gray-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}

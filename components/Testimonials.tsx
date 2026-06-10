import { siteConfig } from "@/config/site";

export default function Testimonials() {
  return (
    <section id="testimonials" className="p-10 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>

      <div className="overflow-x-auto flex gap-4">
        {siteConfig.testimonials.map((r) => (
          <div
            key={r.id}
            className="min-w-62.5 p-4 border rounded bg-white dark:bg-gray-800 dark:border-gray-700"
          >
            {r.text}
          </div>
        ))}
      </div>
    </section>
  );
}

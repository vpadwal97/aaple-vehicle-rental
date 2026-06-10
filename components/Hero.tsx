import { siteConfig } from "@/config/site";
import { Fragment } from "react/jsx-runtime";

export default function Hero() {
  return (
    <section
      id="home"
      className="md:pt-24 pt-12 pb-12 text-center px-4 bg-white dark:bg-gray-950"
    >
      <h2 className="text-4xl font-bold">
        [TAGLINE - e.g. Reliable 7-Seater Vehicle Services]
      </h2>
      <p className="mt-3 text-gray-600">
        {/* Airport Transfers • Outstation Trips • Local Travel */}
        {siteConfig.services.map((s,i) => (
          <Fragment key={s.id}>{s.name} {
            i !== siteConfig.services.length -1 ? " • " : ""
          }</Fragment>
        ))}
      </p>

      <div className="mt-6 flex gap-4 justify-center">
        <a className="bg-blue-600 text-white px-4 py-2 rounded" href="#contact">
          Call Now
        </a>
        <a
          className="bg-green-600 text-white px-4 py-2 rounded"
          href="#contact"
        >
          WhatsApp
        </a>
      </div>
    </section>
  );
}

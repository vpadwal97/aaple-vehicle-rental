import { siteConfig } from "@/config/site";
import Image from "next/image";
import { RxAvatar } from "react-icons/rx";

export default function Contact() {
  return (
    <section id="contact" className="pt-5">
      <div className="p-8 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto space-y-4.5">
          <h2 className="text-2xl font-bold">Contact / Inquiry</h2>
          <div className="grid md:grid-cols-2 gap-4.5">
            <div>
              <div className="grid xl:grid-cols-2 grid-cols-1 gap-4">
                {siteConfig.enquiryHandlers.map((h) => (
                  <div
                    key={h.name}
                    // className="bg-white/90 dark:bg-gray-800/90 backdrop-blur border border-gray-200 dark:border-gray-700 rounded-2xl p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl sm:p-4 p-2 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex md:flex-row flex-col items-center md:justify-between justify-center gap-1">
                      <div className="mx-auto">
                        {h.imgSrc ? (
                          <Image
                            src={h.imgSrc}
                            alt="alt"
                            width={65}
                            height={65}
                            className="rounded-full object-cover border-2 border-gray-200 dark:border-gray-700"
                          />
                        ) : (
                          <RxAvatar size={65} className="text-gray-500" />
                        )}
                      </div>
                      <div className="w-50">
                        <h3 className="font-bold">{h.name}</h3>

                        <p className="text-sm">📞 {h.phone}</p>
                        <a
                          href={`https://wa.me/${h.whatsapp}`}
                          // href={`https://wa.me/${h.whatsapp}?text=${encodeURIComponent(message)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block mt-2 text-green-600"
                        >
                          WhatsApp →
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full h-125">
              <iframe
                src={siteConfig.carInquiryGoogleForm}
                className="w-full h-full border"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

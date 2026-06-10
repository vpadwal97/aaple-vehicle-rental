import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <a
      href="#contact"
      className="fixed bottom-5 right-5 bg-green-500 text-white h-10 w-10 flex items-center justify-center rounded-full shadow-lg"
    >
      <FaWhatsapp size={20} />
    </a>
  );
}

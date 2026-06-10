import { FaArrowCircleUp } from "react-icons/fa";

export default function GoToTopBTN() {
  return (
    <a
      href="#home"
      className="fixed bottom-20 right-5 bg-green-500 text-white h-10 w-10 flex items-center justify-center rounded-full shadow-lg"
    >
      <FaArrowCircleUp size={20} />
    </a>
  );
}

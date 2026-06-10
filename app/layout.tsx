import "./globals.css";

export const metadata = {
  title: "Vehicle Rental",
  description: "7-seater rental service",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className="bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-white transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}

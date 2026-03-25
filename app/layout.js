import "./globals.css";

export const metadata = {
  title: "Brahmanath Pharma | Next.js E-Commerce",
  description: "Database-backed Ayurvedic e-commerce platform for Brahmanath Pharma with admin and Razorpay-ready checkout."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

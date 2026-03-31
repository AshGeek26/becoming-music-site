import "./global.css";

export const metadata = {
  title: "Becoming - Sam",
  description: "A journey of faith, hope, and growth",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
import "./globals.css";

export const metadata = {
  title: "Notes Manager",
  description: "College Notes Manager with Subject Categorization",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

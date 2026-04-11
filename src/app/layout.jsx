import "./globals.css";

export const metadata = {
  title: "Happy Birthday my girl",
  description: "Created with love",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* You can add Google Font links here */}
      </head>
      <body className="antialiased">
        {/* This "children" is where your page.jsx content will appear */}
        {children}
      </body>
    </html>
  );
}
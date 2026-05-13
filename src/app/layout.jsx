import "./globals.css";

export const metadata = {
  title: "Happy Birthday Krishna Sri Vanyamae",
  description: "Made with love for an amazing friend",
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
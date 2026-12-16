import "./globals.css";

export const metadata = {
  title: "Thanga Rajeshwari G | Android & Full Stack Developer",
  description: "Portfolio of Thanga Rajeshwari G, MCA student and Android & Full Stack Developer from Tenkasi.",
  icons: {
    icon: "/assets/avatar.jpg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500&family=Oswald:wght@600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

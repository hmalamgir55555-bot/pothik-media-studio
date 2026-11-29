import "./globals.css";

export const metadata = {
  title: "POTHIK MEDIA STUDIO",
  description: "AI Powered Media Production Studio by H.M. Alamgir",
  applicationName: "PMS",
  manifest: "/manifest.json"
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090909"
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}


import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://your-domain.com"),

  title: {
    default: "NOIR STUDIO | Creative Digital Agency",
    template: "%s | NOIR STUDIO",
  },

  description:
    "NOIR STUDIO is a creative digital agency building modern websites, digital experiences, and innovative brand identities.",

  keywords: [
    "NOIR STUDIO",
    "Creative Agency",
    "Web Design",
    "Website Development",
    "Digital Agency",
    "UI UX Design",
    "Brand Identity",
  ],

  authors: [{ name: "NOIR STUDIO" }],

  openGraph: {
    title: "NOIR STUDIO | Creative Digital Agency",
    description:
      "We create modern websites and digital experiences for ambitious brands.",
    siteName: "NOIR STUDIO",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

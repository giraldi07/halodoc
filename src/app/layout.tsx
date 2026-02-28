import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Halodoc Verification Health',
  description: 'Official portal for verifying medical certificates and doctor recommendations issued through the Halodoc platform.',
  icons: {
    icon: 'https://www.halodoc.com/assets/img/fav.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
        <link rel="icon" href="https://www.halodoc.com/assets/img/fav.png" />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}

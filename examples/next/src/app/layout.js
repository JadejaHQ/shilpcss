import "../styles/main.scss";

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className="dark ltr layout-safe-area safe-area-padding">
      <body>{children}</body>
    </html>
  );
}

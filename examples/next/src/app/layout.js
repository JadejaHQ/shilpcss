import "../styles/main.scss";

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className="dark ltr">
      <body>{children}</body>
    </html>
  );
}

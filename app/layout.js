export const metadata = {
  title: "Playwright on a Vercel preview",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

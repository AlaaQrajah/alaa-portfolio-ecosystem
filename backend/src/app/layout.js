export const metadata = {
  title: 'Alaa Qrajah Portfolio Headless API',
  description: 'Stateless RESTful API for Web and Mobile clients',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

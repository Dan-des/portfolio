import '../styles/globals.css';

export const metadata = {
  title: {
    template: '%s | VendorGrowth AI',
    default: 'VendorGrowth AI'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" sizes="any" />
      </head>
      <body className="app-shell antialiased">
        <header className="max-w-6xl mx-auto px-6 py-8 w-full">
          <p className="text-sm text-slate-400">VendorGrowth AI</p>
          <p className="text-lg font-semibold">Enterprise Revenue Intelligence Suite</p>
        </header>
        <main className="max-w-6xl mx-auto px-6 w-full">{children}</main>
      </body>
    </html>
  );
}

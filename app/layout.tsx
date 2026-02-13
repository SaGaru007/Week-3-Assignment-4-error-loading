export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6">
            Next.js Loading & Error Demo
          </h1>
          {children}
        </div>
      </body>
    </html>
  );
}

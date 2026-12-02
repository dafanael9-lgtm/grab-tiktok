export const metadata = {
  title: 'TikTok DL — No Watermark',
  description: 'Download video TikTok tanpa watermark',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body
        style={{
          margin: 0,
          background: '#000',
          color: '#fff',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {children}
      </body>
    </html>
  );
}

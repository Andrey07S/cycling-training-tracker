export const metadata = {
  title: "Cycling Trainer Tracker",
  description: "Plan cycling sessions by mode, speed and intervals",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

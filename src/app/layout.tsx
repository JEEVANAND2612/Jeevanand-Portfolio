// src/app/layout.tsx
import { Providers } from "@/components/Providers";
import Navbar from "@/components/layout/Navbar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
        <main style={{ overflow: "hidden" }}>
          {children}
        </main>

        </Providers>
      </body>
    </html>
  );
}

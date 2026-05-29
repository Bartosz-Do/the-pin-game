import { ReactNode } from "react";
import { Metadata } from "next";
import "@/style/globals.scss";

export const metadata: Metadata = {
  title: "Pin"
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html>
      <body>
        {children}
      </body>
    </html>
  )
}
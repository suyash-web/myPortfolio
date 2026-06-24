import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://suyashdhir.dev"),
  title: "Suyash Dhir - Robotics Engineer, Perception · Planning · Actuation",
  description:
    "Built full-stack autonomy systems from 3D perception and open-vocabulary scene understanding, to ROS 2 navigation, to embedded actuation on real hardware. MS Robotics & Autonomous Systems (AI), Arizona State University.",
  keywords: [
    "Suyash Dhir", "Robotics Engineer", "ROS 2", "SLAM", "Computer Vision",
    "3D Gaussian Splatting", "Autonomous Systems", "Arizona State University",
  ],
  openGraph: {
    title: "Suyash Dhir - Robotics Engineer",
    description: "Full-stack autonomy: perception, planning, and real hardware engineered end to end.",
    type: "website",
    url: "https://suyashdhir.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suyash Dhir - Robotics Engineer",
    description: "Full-stack autonomy: perception, planning, and real hardware engineered end to end.",
  },
  icons: {
    icon: '/robot-arm.png',
    shortcut: '/robot-arm.png',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body bg-void text-hi antialiased">{children}</body>
    </html>
  );
}

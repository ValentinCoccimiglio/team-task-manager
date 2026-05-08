import "./globals.css";
import { TaskProvider } from "@/context/TaskContext";

export const metadata = {
  title: "Team Task Manager",
  description: "Day 9 project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <TaskProvider>{children}</TaskProvider>
      </body>
    </html>
  );
}
import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AIChatBot from "@/components/chat/AIChatBot";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-1 pt-16 lg:pt-20">{children}</main>
    <Footer />
    <AIChatBot />
  </div>
);

export default Layout;

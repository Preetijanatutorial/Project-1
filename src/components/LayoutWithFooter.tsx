
import { ReactNode } from "react";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

interface LayoutWithFooterProps {
  children: ReactNode;
}

const LayoutWithFooter = ({ children }: LayoutWithFooterProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <NavBar />
      <main className="flex-grow container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28">
        {children}
      </main>
      <Footer linkedinUrl="https://www.linkedin.com/in/vedh-vasala/" />
    </div>
  );
};

export default LayoutWithFooter;

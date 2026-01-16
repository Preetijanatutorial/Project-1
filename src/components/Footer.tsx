
import { Heart, Linkedin } from "lucide-react";

interface FooterProps {
  linkedinUrl: string;
  name?: string;
}

const Footer = ({ linkedinUrl, name = "Vedh Vasala" }: FooterProps) => {
  return (
    <footer className="w-full py-4 border-t border-border/50 mt-auto">
      <div className="container mx-auto px-4 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          Made with <Heart className="h-4 w-4 text-red-500 animate-pulse" /> by
        </div>
        <a 
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-primary hover:underline transition-colors"
        >
          {name} <Linkedin className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;


import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FileText, FileQuestion, BookText, LogOut, Menu, X, Image, Youtube, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NavBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { user, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ to, icon: Icon, label }: { to: string; icon: React.ElementType; label: string }) => (
    <Link to={to} onClick={() => setIsOpen(false)}>
      <div
        className={cn(
          "flex items-center gap-2 py-2 px-4 rounded-lg transition-all duration-200",
          isActive(to)
            ? "bg-primary text-primary-foreground"
            : "hover:bg-secondary text-foreground"
        )}
      >
        <Icon size={18} className={cn(isActive(to) ? "text-primary-foreground" : "text-muted-foreground")} />
        <span className="font-medium">{label}</span>
      </div>
    </Link>
  );

  const handleLogout = async () => {
    await signOut();
    navigate("/auth");
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
            Summarize It
          </div>
        </Link>

        {isMobile ? (
          <>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
            {isOpen && (
              <div className="absolute top-full left-0 right-0 bg-white shadow-lg rounded-b-lg p-4 border-t border-border animate-fade-in">
                <div className="flex flex-col gap-2">
                  {user ? (
                    <>
                      <NavItem to="/text-summarizer" icon={FileText} label="Text Summarizer" />
                      <NavItem to="/pdf-summarizer" icon={BookText} label="PDF Summarizer" />
                      <NavItem to="/image-summarizer" icon={Image} label="Image Summarizer" />
                      <NavItem to="/youtube-summarizer" icon={Youtube} label="YouTube Summarizer" />
                      <NavItem to="/flash-modes" icon={FileQuestion} label="FlashModes" />
                      <div className="py-2 px-4 text-sm text-muted-foreground">
                        Signed in as: {user.email}
                      </div>
                      <Button
                        variant="ghost"
                        className="flex items-center gap-2 justify-start w-full"
                        onClick={handleLogout}
                      >
                        <LogOut size={18} className="text-muted-foreground" />
                        <span>Sign Out</span>
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="default"
                      className="w-full"
                      onClick={() => navigate("/auth")}
                    >
                      Sign In
                    </Button>
                  )}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <div className="flex items-center gap-2">
                  <NavItem to="/text-summarizer" icon={FileText} label="Text Summarizer" />
                  <NavItem to="/pdf-summarizer" icon={BookText} label="PDF Summarizer" />
                  <NavItem to="/image-summarizer" icon={Image} label="Image Summarizer" />
                  <NavItem to="/youtube-summarizer" icon={Youtube} label="YouTube Summarizer" />
                  <NavItem to="/flash-modes" icon={FileQuestion} label="FlashModes" />
                </div>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2 ml-4">
                      <User size={18} className="text-muted-foreground" />
                      <span className="max-w-[120px] truncate">{user.email}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate("/dashboard")}>
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate("/history")}>
                      History
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Sign Out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button
                variant="default"
                className="ml-4"
                onClick={() => navigate("/auth")}
              >
                Sign In
              </Button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;

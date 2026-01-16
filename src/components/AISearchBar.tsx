
import React from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AISearchBarProps {
  onTextSelected: (text: string) => void;
}

const AISearchBar: React.FC<AISearchBarProps> = ({ onTextSelected }) => {
  return (
    <Button 
      variant="outline" 
      size="sm" 
      className="flex items-center gap-2"
      onClick={() => onTextSelected("Example AI search result")}
    >
      <Search className="h-4 w-4" />
      <span>AI Search</span>
    </Button>
  );
};

export default AISearchBar;

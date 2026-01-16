import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Key, Check, AlertTriangle, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

interface ApiKeyManagerProps {
  serviceName: string;
  label: string;
  description?: string;
  helpLink?: string;
  onApiKeySet?: (isSet: boolean) => void;
  isLoading?: boolean;
}

const ApiKeyManager: React.FC<ApiKeyManagerProps> = ({ 
  serviceName, 
  label, 
  description, 
  helpLink,
  onApiKeySet,
  isLoading: externalLoading
}) => {
  const { getApiKey, saveApiKey, user } = useAuth();
  const [apiKey, setApiKey] = useState("");
  const [isSaved, setIsSaved] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [internalLoading, setInternalLoading] = useState(false);
  
  // Combine external and internal loading states
  const isLoading = externalLoading || internalLoading;

  useEffect(() => {
    if (user) {
      fetchApiKey();
    }
  }, [user]);

  const fetchApiKey = async () => {
    setInternalLoading(true);
    try {
      const key = await getApiKey(serviceName);
      if (key) {
        setApiKey(key);
        setIsSaved(true);
        onApiKeySet?.(true);
      } else {
        setApiKey("");
        setIsSaved(false);
        onApiKeySet?.(false);
      }
    } catch (error) {
      console.error("Error fetching API key:", error);
    } finally {
      setInternalLoading(false);
    }
  };

  const handleSaveApiKey = async () => {
    if (!apiKey.trim()) {
      toast.error("Please enter a valid API key");
      return;
    }

    setInternalLoading(true);
    try {
      await saveApiKey(serviceName, apiKey.trim());
      setIsSaved(true);
      onApiKeySet?.(true);
    } catch (error) {
      console.error("Error saving API key:", error);
    } finally {
      setInternalLoading(false);
    }
  };

  const handleClearApiKey = async () => {
    setApiKey("");
    setIsSaved(false);
    onApiKeySet?.(false);
    // We don't delete from DB, just clear the UI state
    // If you want to actually delete, you'd need to implement that in AuthContext
  };

  if (!user) {
    return (
      <div className="w-full p-4 border rounded-lg bg-card">
        <div className="text-sm text-muted-foreground">
          Please sign in to manage API keys.
        </div>
      </div>
    );
  }

  return (
    <div className="w-full p-4 border rounded-lg bg-card">
      <div className="flex items-center gap-2 mb-2">
        <Key className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-medium">{label}</h3>
      </div>
      
      <div className="text-sm text-muted-foreground mb-4">
        {description && <p>{description}</p>}
        {helpLink && (
          <a 
            href={helpLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:underline inline-flex items-center gap-1 mt-1"
          >
            Get your {label}
          </a>
        )}
      </div>
      
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Input
            type={isVisible ? "text" : "password"}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={`Enter your ${label}`}
            className="pr-24"
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => setIsVisible(!isVisible)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground px-2 py-1"
            disabled={isLoading}
          >
            {isVisible ? "Hide" : "Show"}
          </button>
        </div>
        
        <div className="flex gap-2">
          <Button 
            onClick={handleSaveApiKey} 
            className="flex items-center gap-2"
            variant={isSaved ? "outline" : "default"}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : isSaved ? (
              <>
                <Check className="h-4 w-4" />
                <span>Saved</span>
              </>
            ) : (
              <span>Save API Key</span>
            )}
          </Button>
          
          {isSaved && (
            <Button
              variant="outline"
              onClick={handleClearApiKey}
              disabled={isLoading}
            >
              Clear
            </Button>
          )}
        </div>
      </div>
      
      <div className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
        <AlertTriangle className="h-4 w-4 flex-shrink-0 mt-0.5" />
        <p>
          Your API key is stored securely in the Supabase database and protected by Row Level Security.
          Only you can access your own API keys.
        </p>
      </div>
    </div>
  );
};

export default ApiKeyManager;

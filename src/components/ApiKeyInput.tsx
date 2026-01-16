
import React from "react";
import { getTemporaryApiKey } from "@/utils/geminiApi";

interface ApiKeyInputProps {
  onApiKeySet?: (isSet: boolean) => void;
}

const ApiKeyInput: React.FC<ApiKeyInputProps> = ({ onApiKeySet }) => {
  // Default to true since we have a default key
  React.useEffect(() => {
    // Notify parent component that API key is set
    onApiKeySet?.(true);
  }, [onApiKeySet]);

  return null; // No UI needed as we're using the default API key
};

export default ApiKeyInput;

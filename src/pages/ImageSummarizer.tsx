import { useState, useRef, useEffect } from "react";
import { Upload, Image as ImageIcon, FileText } from "lucide-react";
import { toast } from "sonner";
import NavBar from "@/components/NavBar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import EnhancedLoading from "@/components/EnhancedLoading";
import PageHeader from "@/components/PageHeader";
import ApiKeyInput from "@/components/ApiKeyInput";
import { useHistory } from "@/contexts/HistoryContext";
import { summarizeImage } from "@/utils/geminiApi";

const ImageSummarizer = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [summary, setSummary] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [imageName, setImageName] = useState<string>("");
  const [isApiKeySet, setIsApiKeySet] = useState(true); // Default to true because we have a default key
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addToHistory } = useHistory();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check if the file is an image
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file");
      return;
    }

    // Create URL for the image
    const imageUrl = URL.createObjectURL(file);
    setSelectedImage(imageUrl);
    setSummary("");
    setImageName(file.name);
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const getBase64FromUrl = async (url: string): Promise<string> => {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleGenerateSummary = async () => {
    if (!selectedImage) {
      toast("Please upload an image first");
      return;
    }

    setIsLoading(true);

    try {
      // Convert image to base64
      const base64Image = await getBase64FromUrl(selectedImage);
      
      // Call Gemini API to get image description
      const generatedSummary = await summarizeImage(base64Image);
      
      setSummary(generatedSummary);
      
      // Add to history
      addToHistory({
        type: 'image',
        title: imageName || 'Unnamed Image',
        summary: generatedSummary,
      });
      
      toast("Summary generated successfully!");
    } catch (error) {
      console.error("Error generating summary:", error);
      
      // Fallback to mock summary if API fails
      const mockSummary = "This image appears to show a scene with various visual elements. The composition suggests it was taken with care to capture specific details. Without more context, this appears to be a high-quality photograph that effectively portrays its subject.";
      setSummary(mockSummary);
      
      toast("Using fallback summary due to API error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setSummary("");
    setImageName("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <PageHeader
            title="Image Summarizer" 
            description="Upload an image and get a comprehensive description of its contents."
          >
            <div className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                AI-powered descriptions using Gemini
              </span>
            </div>
          </PageHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-primary" />
                <span>Upload Image</span>
              </h2>
              
              <div className="space-y-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  ref={fileInputRef}
                />
                
                <div 
                  className="border-2 border-dashed border-border rounded-lg p-4 text-center cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={triggerFileInput}
                >
                  {selectedImage ? (
                    <div className="space-y-4">
                      <img 
                        src={selectedImage} 
                        alt="Selected" 
                        className="max-h-60 mx-auto rounded-md object-contain"
                      />
                      <p className="text-sm text-muted-foreground">
                        Click to change image
                      </p>
                    </div>
                  ) : (
                    <div className="py-6 flex flex-col items-center">
                      <Upload className="h-10 w-10 text-muted-foreground mb-2" />
                      <p className="text-muted-foreground">
                        Click to upload an image
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        JPG, PNG, GIF up to 10MB
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    onClick={handleGenerateSummary} 
                    disabled={!selectedImage || isLoading || !isApiKeySet}
                    className="w-full"
                  >
                    {isLoading ? "Generating..." : "Generate Summary"}
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    onClick={handleReset}
                    disabled={!selectedImage || isLoading}
                  >
                    Reset
                  </Button>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                <span>Image Description</span>
              </h2>
              
              {isLoading ? (
                <div className="flex flex-col items-center justify-center min-h-60 py-8">
                  <EnhancedLoading size="md" text="Analyzing image with Gemini..." />
                </div>
              ) : summary ? (
                <div className="bg-accent/30 p-4 rounded-lg min-h-60">
                  <p className="whitespace-pre-wrap">{summary}</p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center min-h-60 text-center text-muted-foreground p-4">
                  <ImageIcon className="h-10 w-10 mb-2 opacity-50" />
                  <p>Upload an image and click "Generate Summary" to get a description</p>
                </div>
              )}
              
              {summary && (
                <div className="mt-4">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => {
                      navigator.clipboard.writeText(summary);
                      toast.success("Summary copied to clipboard");
                    }}
                  >
                    Copy to Clipboard
                  </Button>
                </div>
              )}
            </Card>
          </div>
          
          <div className="mt-10 p-6 bg-card border border-border rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold mb-4">How It Works</h2>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium">1</span>
                </div>
                <span>Upload any image you'd like to analyze</span>
              </li>
              <li className="flex gap-2">
                <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium">2</span>
                </div>
                <span>Click "Generate Summary" to process the image with Gemini AI</span>
              </li>
              <li className="flex gap-2">
                <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium">3</span>
                </div>
                <span>View and copy the detailed AI-generated description of your image</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ImageSummarizer;

import { useState, useRef, useEffect } from "react";
import { toast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { FileText, Copy, Upload, FileX, CheckCircle2 } from "lucide-react";
import NavBar from "@/components/NavBar";
import * as pdfjs from 'pdfjs-dist';
import { summarizePdf, getTemporaryApiKey } from "@/utils/geminiApi";

// Initialize PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const PdfSummarizer = () => {
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<"concise" | "detailed">("concise");
  const [progress, setProgress] = useState(0);
  const [useAI, setUseAI] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Check if API key is set - we're removing this functionality as per user request
    // Just ensuring the app works with the default key
    if (getTemporaryApiKey()) {
      // API key is available
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      
      if (selectedFile.type !== "application/pdf") {
        toast({
          title: "Invalid File Type",
          description: "Please upload a PDF file",
          variant: "destructive"
        });
        return;
      }
      
      if (selectedFile.size > 10 * 1024 * 1024) { // 10MB limit
        toast({
          title: "File Too Large",
          description: "Please upload a file smaller than 10MB",
          variant: "destructive"
        });
        return;
      }
      
      setFile(selectedFile);
      setSummary("");
    }
  };

  // Extract text from PDF
  const extractTextFromPdf = async (pdfFile: File): Promise<string> => {
    try {
      const arrayBuffer = await pdfFile.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
      const numPages = pdf.numPages;
      let fullText = "";
      
      for (let i = 1; i <= numPages; i++) {
        // Update progress as we process each page
        setProgress(Math.floor((i / numPages) * 50)); // First 50% for extraction
        
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item: any) => item.str)
          .join(" ");
        
        fullText += pageText + " ";
      }
      
      return fullText.trim();
    } catch (error) {
      console.error("Error extracting text from PDF:", error);
      throw new Error("Failed to extract text from PDF");
    }
  };
  
  // Simple text summarization function (fallback when not using API)
  const summarizeTextLocally = (text: string, isDetailed: boolean): string => {
    if (!text.trim()) return "No text content found in the PDF.";
    
    try {
      // Split the text into sentences
      const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
      
      if (sentences.length === 0) return "Could not identify sentences in the PDF.";
      
      // Calculate how many sentences to include based on mode
      const summaryLength = isDetailed 
        ? Math.ceil(sentences.length * 0.5) // 50% for detailed
        : Math.ceil(sentences.length * 0.2); // 20% for concise
      
      // Take important sentences (for simplicity, we'll take evenly distributed sentences)
      const step = Math.max(1, Math.floor(sentences.length / summaryLength));
      const importantSentences = [];
      
      for (let i = 0; i < sentences.length && importantSentences.length < summaryLength; i += step) {
        importantSentences.push(sentences[i]);
        
        // Update progress for summarization part (50-95%)
        setProgress(50 + Math.floor((importantSentences.length / summaryLength) * 45));
      }
      
      return importantSentences.join(" ");
    } catch (error) {
      console.error("Error summarizing text:", error);
      return "An error occurred while summarizing the PDF content.";
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      toast({
        title: "No File Selected",
        description: "Please upload a PDF file",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    setSummary("");
    setProgress(0);

    try {
      // Extract text from PDF
      const extractedText = await extractTextFromPdf(file);
      
      if (!extractedText || extractedText.trim().length === 0) {
        throw new Error("No text could be extracted from this PDF");
      }
      
      let summaryText;
      
      if (useAI) {
        // Update progress for API call
        setProgress(60);
        // Use Gemini API to summarize
        summaryText = await summarizePdf(extractedText, file.name, mode);
        // Complete the progress
        setProgress(100);
      } else {
        // Use local summarization
        summaryText = summarizeTextLocally(extractedText, mode === "detailed");
      }
      
      // Set the summary
      setSummary(summaryText);
      
      toast({
        title: "Summary Generated",
        description: `Your PDF has been successfully summarized using ${useAI ? 'AI' : 'basic'} processing`
      });
    } catch (error) {
      console.error("Error processing PDF:", error);
      toast({
        title: "Processing Error",
        description: error instanceof Error ? error.message : "Failed to process PDF",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    toast({
      title: "Copied",
      description: "Summary copied to clipboard"
    });
  };

  const handleClear = () => {
    setFile(null);
    setSummary("");
    setProgress(0);
    // Reset the file input
    if (fileInputRef.current) fileInputRef.current.value = "";
  };
  
  // Function to handle drag and drop
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      
      if (droppedFile.type !== "application/pdf") {
        toast({
          title: "Invalid File Type",
          description: "Please upload a PDF file",
          variant: "destructive"
        });
        return;
      }
      
      if (droppedFile.size > 10 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: "Please upload a file smaller than 10MB",
          variant: "destructive"
        });
        return;
      }
      
      setFile(droppedFile);
      setSummary("");
    }
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              <FileText className="h-8 w-8 text-primary" />
              PDF Summarizer
            </h1>
            <p className="text-muted-foreground">
              Upload any PDF document to generate a concise or detailed summary
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8">
            <Card className="border-border/50 shadow-sm animate-slide-in opacity-0" style={{ animationFillMode: "forwards" }}>
              <CardHeader>
                <CardTitle>Upload PDF</CardTitle>
                <CardDescription>
                  Select a PDF file to summarize (max 10MB)
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div 
                  className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:bg-accent/40 transition-colors"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                >
                  <input
                    id="pdf-upload"
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    ref={fileInputRef}
                  />
                  
                  <label htmlFor="pdf-upload" className="cursor-pointer flex flex-col items-center justify-center">
                    <Upload className="h-10 w-10 text-muted-foreground mb-3" />
                    <p className="font-medium mb-1">Click to upload a PDF</p>
                    <p className="text-sm text-muted-foreground">or drag and drop</p>
                  </label>
                </div>
                
                {file && (
                  <div className="mt-4 bg-secondary/50 p-3 rounded-lg flex items-center justify-between">
                    <div className="flex items-center">
                      <FileText className="h-5 w-5 text-primary mr-2" />
                      <span className="text-sm font-medium truncate max-w-xs">{file.name}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleClear}
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    >
                      <FileX className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                
                {/* AI Mode Toggle */}
                <div className="mt-6 flex items-center space-x-2">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="use-ai"
                      checked={useAI}
                      onChange={(e) => setUseAI(e.target.checked)}
                      className="rounded text-primary focus:ring-primary"
                    />
                    <label htmlFor="use-ai" className="text-sm font-medium cursor-pointer">
                      Use AI-powered summarization (Gemini)
                    </label>
                  </div>
                </div>
                
                {isLoading && (
                  <div className="mt-4">
                    <p className="text-sm text-muted-foreground mb-2">
                      {progress < 50 ? "Extracting text..." : progress < 60 ? "Preparing for summarization..." : "Generating summary..."}
                    </p>
                    <Progress value={progress} className="h-2" />
                  </div>
                )}
              </CardContent>
              
              <CardFooter className="flex justify-between flex-wrap gap-4">
                <div></div>
                
                <div className="flex gap-2">
                  <div className="border rounded-md overflow-hidden">
                    <Tabs defaultValue="concise" onValueChange={(value) => setMode(value as "concise" | "detailed")}>
                      <TabsList className="bg-transparent border-r">
                        <TabsTrigger value="concise" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                          Concise
                        </TabsTrigger>
                        <TabsTrigger value="detailed" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                          Detailed
                        </TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>
                  
                  <Button 
                    onClick={handleSubmit}
                    disabled={isLoading || !file} 
                    className="button-hover"
                  >
                    {isLoading ? (
                      <>
                        <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                        <span>Summarizing...</span>
                      </>
                    ) : (
                      <>
                        <FileText className="mr-2 h-4 w-4" />
                        <span>Summarize</span>
                      </>
                    )}
                  </Button>
                </div>
              </CardFooter>
            </Card>
            
            {summary && (
              <Card className="border-border/50 shadow-sm animate-slide-in opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div>
                    <CardTitle>Summary</CardTitle>
                    <CardDescription>
                      {mode === "concise" ? "Concise version of your PDF" : "Detailed version of your PDF"}
                    </CardDescription>
                  </div>
                  
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleCopy}
                    className="h-8 w-8"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </CardHeader>
                
                <CardContent>
                  <div className="bg-secondary/50 rounded-lg p-4 text-secondary-foreground whitespace-pre-line">
                    {summary}
                  </div>
                </CardContent>
                
                <CardFooter>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" />
                    <span>{mode === "concise" ? "Concise" : "Detailed"} summary generated {useAI ? "with AI" : "locally"}</span>
                  </div>
                </CardFooter>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PdfSummarizer;

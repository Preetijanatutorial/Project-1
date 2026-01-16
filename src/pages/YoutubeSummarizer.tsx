import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import { Youtube, FileText, Copy, ClipboardCheck, Loader2, CheckCircle2, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import NavBar from "@/components/NavBar";
import PageHeader from "@/components/PageHeader";
import { useHistory } from "@/contexts/HistoryContext";
import { summarizeYoutubeVideo } from "@/utils/geminiApi";
import EnhancedLoading from "@/components/EnhancedLoading";

const YoutubeSummarizer = () => {
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<"concise" | "detailed">("concise");
  const [videoTitle, setVideoTitle] = useState("");
  const [videoId, setVideoId] = useState("");
  const { addToHistory } = useHistory();
  const summaryRef = useRef<HTMLDivElement>(null);

  const extractVideoId = (url: string): string | null => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  // Function to get video title from YouTube Data API (mock function for now)
  const getVideoTitle = async (videoId: string): Promise<string> => {
    // In a real implementation, you would call the YouTube Data API
    // For now, using a placeholder title
    return "YouTube Video #" + videoId.substring(0, 6);
  };

  const handleSubmit = async () => {
    if (!youtubeUrl.trim()) {
      toast("Please enter a YouTube video URL");
      return;
    }

    const extractedVideoId = extractVideoId(youtubeUrl);
    if (!extractedVideoId) {
      toast("Please enter a valid YouTube video URL");
      return;
    }

    setIsLoading(true);
    setSummary("");
    setVideoId(extractedVideoId);

    try {
      // Get the video title
      const title = await getVideoTitle(extractedVideoId);
      setVideoTitle(title);

      // Using the Gemini API to generate the summary
      const summaryText = await summarizeYoutubeVideo(extractedVideoId, title, mode);
      setSummary(summaryText);
      
      // Add to history
      addToHistory({
        type: 'youtube',
        title: title,
        summary: summaryText,
      });
      
      toast("YouTube video has been successfully summarized");
    } catch (error) {
      console.error("Summarization error:", error);
      // Falls back to mock data if API fails
      const mockVideoTitle = "Understanding Web Development Fundamentals";
      setVideoTitle(mockVideoTitle);
      
      const mockSummary = `This video covers essential web development concepts. Key points include:
      
1. HTML structure and semantic elements
2. CSS styling fundamentals
3. JavaScript basics for interactivity
4. Responsive design principles
5. Web accessibility best practices`;
      
      setSummary(mockSummary);
      
      toast("Using fallback summary due to API error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    toast("Summary copied to clipboard");
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <PageHeader
            title="YouTube Video Summarizer"
            description="Enter a YouTube video URL to generate a concise or detailed summary of its content"
          >
            <div className="flex items-center gap-2">
              <Youtube className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                AI-powered summaries using Gemini
              </span>
            </div>
          </PageHeader>
          
          <div className="grid grid-cols-1 gap-8">
            <Card className="border-border/50 shadow-sm animate-slide-in opacity-0" style={{ animationFillMode: "forwards" }}>
              <CardHeader>
                <CardTitle>YouTube Video URL</CardTitle>
                <CardDescription>
                  Paste the URL of the YouTube video you want to summarize
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex flex-col gap-4">
                  <Input
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                  />
                  
                  {videoId && !isLoading && summary && (
                    <div className="mt-4 rounded-lg overflow-hidden border">
                      <iframe
                        width="100%"
                        height="315"
                        src={`https://www.youtube.com/embed/${videoId}`}
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="border-0"
                      ></iframe>
                    </div>
                  )}
                </div>
              </CardContent>
              
              <CardFooter className="flex justify-between flex-wrap gap-4">
                <div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setYoutubeUrl("");
                      setSummary("");
                      setVideoTitle("");
                      setVideoId("");
                    }}
                    disabled={isLoading || !youtubeUrl}
                  >
                    Clear
                  </Button>
                </div>
                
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
                    disabled={isLoading || !youtubeUrl.trim()} 
                  >
                    {isLoading ? (
                      <>
                        <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                        <span>Summarizing...</span>
                      </>
                    ) : (
                      <>
                        <Wand2 className="mr-2 h-4 w-4" />
                        <span>Summarize</span>
                      </>
                    )}
                  </Button>
                </div>
              </CardFooter>
            </Card>
            
            {isLoading ? (
              <Card className="border-border/50 shadow-sm p-6 animate-slide-in opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
                <div className="flex flex-col items-center justify-center py-10">
                  <EnhancedLoading size="lg" text="Generating summary with Gemini..." />
                </div>
              </Card>
            ) : summary && (
              <Card className="border-border/50 shadow-sm animate-slide-in opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div>
                    <CardTitle>Video Summary</CardTitle>
                    <CardDescription>
                      {videoTitle && (
                        <span className="font-medium text-foreground">{videoTitle}</span>
                      )}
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
                    <span>{mode === "concise" ? "Concise" : "Detailed"} summary generated for YouTube video</span>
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

export default YoutubeSummarizer;

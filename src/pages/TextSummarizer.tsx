import { useState } from "react";
import { toast } from "sonner";
import { FilePlus2, FileQuestion, Copy, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import NavBar from "@/components/NavBar";
import PageHeader from "@/components/PageHeader";
import AISearchBar from "@/components/AISearchBar";
import { summarizeText } from "@/utils/geminiApi";
import { useHistory } from "@/contexts/HistoryContext";

const TextSummarizer = () => {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<"concise" | "detailed">("concise");
  const { addToHistory } = useHistory();

  const handleSummarize = async () => {
    if (!text.trim()) {
      toast.error("Please enter text to summarize");
      return;
    }

    setIsLoading(true);
    setSummary("");

    try {
      const generatedSummary = await summarizeText(text, mode);
      setSummary(generatedSummary);

      addToHistory({
        type: 'text',
        title: 'Text Summary',
        summary: generatedSummary,
      });

      toast.success("Summary generated successfully!");
    } catch (error: any) {
      console.error("Error generating summary:", error);
      toast.error(error.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    toast.success("Copied to clipboard");
  };

  const handleClear = () => {
    setText("");
    setSummary("");
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <PageHeader
            title="Text Summarizer"
            description="Summarize any text into concise or detailed formats."
          >
            <div className="flex items-center gap-2">
              <FilePlus2 className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                AI-powered summarization using Gemini
              </span>
            </div>
          </PageHeader>

          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <FileQuestion className="h-4 w-4 text-muted-foreground" />
                <label
                  htmlFor="text"
                  className="text-sm font-medium text-muted-foreground"
                >
                  Enter Text
                </label>
              </div>
              <Textarea
                id="text"
                placeholder="Enter text to summarize..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="resize-none"
              />
              <div className="flex justify-between items-center">
                <AISearchBar onTextSelected={setText} />
                <Button
                  onClick={handleClear}
                  variant="outline"
                  size="sm"
                  className="text-muted-foreground"
                >
                  Clear
                </Button>
              </div>
            </div>

            <div className="border rounded-md overflow-hidden">
              <Tabs
                defaultValue="concise"
                onValueChange={(value) => setMode(value as "concise" | "detailed")}
              >
                <TabsList className="bg-transparent border-r">
                  <TabsTrigger
                    value="concise"
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    Concise
                  </TabsTrigger>
                  <TabsTrigger
                    value="detailed"
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    Detailed
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <Button
              onClick={handleSummarize}
              disabled={isLoading || !text.trim()}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <Clock className="mr-2 h-4 w-4 animate-spin" />
                  <span>Summarizing...</span>
                </>
              ) : (
                <>
                  <FilePlus2 className="mr-2 h-4 w-4" />
                  <span>Summarize</span>
                </>
              )}
            </Button>

            {summary && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FileQuestion className="h-4 w-4 text-muted-foreground" />
                    <label className="text-sm font-medium text-muted-foreground">
                      Summary
                    </label>
                  </div>
                  <Button
                    onClick={handleCopy}
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <div className="bg-secondary/50 rounded-lg p-4 text-secondary-foreground whitespace-pre-line">
                  {summary}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TextSummarizer;

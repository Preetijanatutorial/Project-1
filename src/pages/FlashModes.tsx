
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea"; 
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import NavBar from "@/components/NavBar";
import { toast } from "sonner";
import { BookOpen, ArrowLeft, Edit3, Activity, FileText, Upload, FileX } from "lucide-react";
import { generateQuestionsFromTextWithAI } from "@/utils/geminiApi";
import * as pdfjs from 'pdfjs-dist';

// Initialize PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const FlashModes = () => {
  const { text } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<Array<{ question: string; answer: string; }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputText, setInputText] = useState<string>("");
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfText, setPdfText] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"text" | "pdf">("text");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (text) {
      generateFlashcards(text);
    }
  }, [text]);

  const generateFlashcards = async (textContent: string) => {
    setIsLoading(true);
    try {
      const generatedQuestions = await generateQuestionsFromTextWithAI(textContent);
      setQuestions(generatedQuestions);
    } catch (error) {
      console.error("Error generating flashcards:", error);
      toast.error("Failed to generate flashcards. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleTextSubmit = () => {
    if (!inputText.trim()) {
      toast.error("Please enter some text to generate flashcards");
      return;
    }
    generateFlashcards(inputText);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    if (file.type !== "application/pdf") {
      toast.error("Please upload a PDF file");
      return;
    }

    setPdfFile(file);
    try {
      const text = await extractTextFromPDF(file);
      setPdfText(text);
    } catch (error) {
      console.error("Error extracting text from PDF:", error);
      toast.error("Failed to extract text from PDF. Please try again.");
    }
  };

  const extractTextFromPDF = async (pdfFile: File): Promise<string> => {
    const arrayBuffer = await pdfFile.arrayBuffer();
    const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
    
    let fullText = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(" ");
      fullText += pageText + "\n";
    }
    
    return fullText;
  };

  const handlePdfSubmit = () => {
    if (!pdfText) {
      toast.error("Please upload a PDF file first");
      return;
    }
    generateFlashcards(pdfText);
  };

  const clearPdf = () => {
    setPdfFile(null);
    setPdfText("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const navigateBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center mb-4">
              <Button variant="ghost" onClick={navigateBack} className="mr-2">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <BookOpen className="h-8 w-8 text-primary" />
                Flashcard Generator
              </h1>
            </div>
            <p className="text-muted-foreground">
              Turn any text into interactive flashcards for effective learning.
            </p>
          </div>

          <div className="mb-6">
            <div className="flex border-b space-x-4">
              <button
                className={`pb-2 px-2 transition-colors ${activeTab === "text" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
                onClick={() => setActiveTab("text")}
              >
                <div className="flex items-center">
                  <Edit3 className="mr-2 h-4 w-4" />
                  Text Input
                </div>
              </button>
              <button
                className={`pb-2 px-2 transition-colors ${activeTab === "pdf" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
                onClick={() => setActiveTab("pdf")}
              >
                <div className="flex items-center">
                  <FileText className="mr-2 h-4 w-4" />
                  PDF Upload
                </div>
              </button>
            </div>
          </div>

          {activeTab === "text" && (
            <Card className="mb-8 border-border/50 shadow-sm">
              <CardHeader>
                <CardTitle>Enter Text</CardTitle>
                <CardDescription>
                  Paste or type any text you want to convert into flashcards.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Enter your text here..."
                  className="min-h-[200px] resize-y"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
              </CardContent>
              <CardFooter>
                <Button 
                  onClick={handleTextSubmit} 
                  disabled={isLoading || !inputText.trim()}
                >
                  Generate Flashcards
                </Button>
              </CardFooter>
            </Card>
          )}

          {activeTab === "pdf" && (
            <Card className="mb-8 border-border/50 shadow-sm">
              <CardHeader>
                <CardTitle>Upload PDF</CardTitle>
                <CardDescription>
                  Upload a PDF file to extract text and generate flashcards.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {!pdfFile ? (
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-md p-8 cursor-pointer hover:bg-accent/50 transition-colors">
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".pdf"
                        className="hidden"
                      />
                      <Upload className="h-12 w-12 text-muted-foreground mb-2" />
                      <p className="text-center text-muted-foreground">
                        Click to upload or drag and drop a PDF file
                      </p>
                    </label>
                  ) : (
                    <div className="flex items-center justify-between border rounded-md p-4">
                      <div className="flex items-center">
                        <FileText className="h-8 w-8 mr-2" />
                        <div>
                          <p className="font-medium">{pdfFile.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {(pdfFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" onClick={clearPdf}>
                        <FileX className="h-5 w-5" />
                      </Button>
                    </div>
                  )}
                  
                  {pdfText && (
                    <div className="border rounded-md p-4 mt-4">
                      <p className="text-sm text-muted-foreground mb-2">Preview:</p>
                      <p className="text-sm max-h-[200px] overflow-y-auto">
                        {pdfText.substring(0, 300)}
                        {pdfText.length > 300 && "..."}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={handlePdfSubmit} disabled={isLoading || !pdfText}>
                  Generate Flashcards from PDF
                </Button>
              </CardFooter>
            </Card>
          )}

          <Card className="border-border/50 shadow-sm animate-slide-in opacity-0" style={{ animationFillMode: "forwards" }}>
            <CardHeader>
              <CardTitle>Generated Flashcards</CardTitle>
              <CardDescription>
                Review the flashcards generated from the provided text.
              </CardDescription>
            </CardHeader>

            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center min-h-[200px]">
                  <Activity className="h-8 w-8 animate-spin text-muted-foreground" />
                  <span className="ml-2 text-muted-foreground">Generating flashcards...</span>
                </div>
              ) : questions.length > 0 ? (
                <div className="space-y-4">
                  {questions.map((item, index) => (
                    <div key={index} className="border rounded-md p-4">
                      <p className="font-semibold">
                        <BookOpen className="inline-block h-5 w-5 mr-2 align-middle" />
                        Question: {item.question}
                      </p>
                      <p className="mt-2">
                        <Edit3 className="inline-block h-5 w-5 mr-2 align-middle" />
                        Answer: {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center justify-center min-h-[200px] text-center">
                  <p className="text-muted-foreground">
                    No flashcards generated. Please provide text to generate flashcards.
                  </p>
                </div>
              )}
            </CardContent>

            <CardFooter>
              <Button 
                onClick={() => {
                  if (activeTab === "text" && inputText) {
                    generateFlashcards(inputText);
                  } else if (activeTab === "pdf" && pdfText) {
                    generateFlashcards(pdfText);
                  } else if (text) {
                    generateFlashcards(text);
                  }
                }} 
                disabled={isLoading || (
                  (activeTab === "text" ? !inputText : activeTab === "pdf" ? !pdfText : !text)
                )}
              >
                Regenerate Flashcards
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default FlashModes;

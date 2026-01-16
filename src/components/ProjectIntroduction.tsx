
import React from "react";
import { BookOpen, Lightbulb, Zap, Brain, Clock, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ProjectIntroduction = () => {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight gradient-text">Welcome to Summarize It</h2>
        
        <p className="text-lg text-muted-foreground">
          Summarize It is an AI-powered content processing platform designed to revolutionize 
          how you interact with and learn from various types of content. Using Google's advanced 
          Gemini AI technology, we help you efficiently digest information from text, PDFs, 
          images, and YouTube videos.
        </p>
        
        <p className="text-lg text-muted-foreground">
          In today's world of information overload, our platform provides you with the tools 
          to quickly extract key insights, generate concise summaries, create study questions, 
          and engage with content through an intelligent Q&A system.
        </p>
      </section>

      <section>
        <h3 className="text-xl font-bold mb-4">Why Use Summarize It?</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-background to-secondary/10 border border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">Save Time</h4>
                  <p className="text-muted-foreground">
                    Transform hours of reading or watching into minutes of focused learning with 
                    our efficient summarization tools.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-background to-secondary/10 border border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Brain className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">Enhance Learning</h4>
                  <p className="text-muted-foreground">
                    Our FlashModes feature generates questions from your content, helping you 
                    retain information through active recall.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-background to-secondary/10 border border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">Work Efficiently</h4>
                  <p className="text-muted-foreground">
                    Extract key insights from multiple content types in one platform, 
                    streamlining your research and learning process.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-bold mb-4">How It Works</h3>
        
        <div className="relative">
          <div className="absolute left-4 h-full w-0.5 bg-border" />
          
          <div className="relative pl-10 pb-8">
            <div className="absolute left-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white font-bold">1</div>
            <h4 className="text-lg font-semibold mb-2">Input Your Content</h4>
            <p className="text-muted-foreground">
              Simply paste text, upload a PDF document or image, or provide a YouTube URL to get started.
            </p>
          </div>
          
          <div className="relative pl-10 pb-8">
            <div className="absolute left-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white font-bold">2</div>
            <h4 className="text-lg font-semibold mb-2">Select Processing Options</h4>
            <p className="text-muted-foreground">
              Choose the level of detail for your summary or select the FlashModes feature to generate study questions.
            </p>
          </div>
          
          <div className="relative pl-10 pb-8">
            <div className="absolute left-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white font-bold">3</div>
            <h4 className="text-lg font-semibold mb-2">Review Results</h4>
            <p className="text-muted-foreground">
              Get instant AI-generated summaries, questions, or detailed analyses of your content.
            </p>
          </div>
          
          <div className="relative pl-10">
            <div className="absolute left-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white font-bold">4</div>
            <h4 className="text-lg font-semibold mb-2">Save and Continue Learning</h4>
            <p className="text-muted-foreground">
              All your processed content is saved in your history for easy access later.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-bold mb-4">Key Features</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start space-x-4">
            <div className="bg-primary/10 p-2 rounded">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">Multiple Content Support</h4>
              <p className="text-sm text-muted-foreground">
                Process text, PDF documents, images, and YouTube videos all in one platform.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-4">
            <div className="bg-primary/10 p-2 rounded">
              <Lightbulb className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">Smart Summarization</h4>
              <p className="text-sm text-muted-foreground">
                AI-powered technology provides concise yet comprehensive content summaries.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-4">
            <div className="bg-primary/10 p-2 rounded">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">FlashModes</h4>
              <p className="text-sm text-muted-foreground">
                Generate insightful questions from your content to enhance learning retention.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-4">
            <div className="bg-primary/10 p-2 rounded">
              <Lock className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold mb-1">Privacy-Focused</h4>
              <p className="text-sm text-muted-foreground">
                Your content is processed using your own API key, ensuring your data privacy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary/5 p-6 rounded-lg border border-border/50">
        <h3 className="text-xl font-bold mb-4">Get Started Now</h3>
        <p className="mb-4">
          Ready to transform how you learn and process information? Provide your 
          Gemini API key and start summarizing your content today.
        </p>
        <p className="text-sm text-muted-foreground">
          Note: This application requires a Gemini API key from Google to function. 
          The application does not store your key on any server - it's stored locally 
          in your browser for your convenience and security.
        </p>
      </section>
    </div>
  );
};

export default ProjectIntroduction;

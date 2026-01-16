
import React from "react";
import { useNavigate } from "react-router-dom";
import { FileText, BookText, FileQuestion, Image, Youtube } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/PageHeader";
import ProjectIntroduction from "@/components/ProjectIntroduction";
import DiagramSection from "@/components/DiagramSection";
import LayoutWithFooter from "@/components/LayoutWithFooter";

const Dashboard = () => {
  const navigate = useNavigate();

  const tools = [
    {
      title: "Text Summarizer",
      description: "Summarize articles, essays, research papers, and more",
      icon: FileText,
      path: "/text-summarizer"
    },
    {
      title: "PDF Summarizer",
      description: "Extract key information from PDF documents",
      icon: BookText,
      path: "/pdf-summarizer"
    },
    {
      title: "Image Summarizer",
      description: "Get descriptions and analysis of image content",
      icon: Image,
      path: "/image-summarizer"
    },
    {
      title: "YouTube Summarizer",
      description: "Quickly understand video content without watching entirely",
      icon: Youtube,
      path: "/youtube-summarizer"
    },
    {
      title: "FlashModes",
      description: "Generate questions from content for better learning",
      icon: FileQuestion,
      path: "/flash-modes"
    }
  ];

  return (
    <LayoutWithFooter>
      <PageHeader 
        title="Dashboard" 
        description="Access all the AI-powered tools to process your content"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {tools.map((tool) => (
          <Card 
            key={tool.title} 
            className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 border border-border/50"
          >
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <tool.icon className="h-5 w-5 text-primary" />
                {tool.title}
              </CardTitle>
              <CardDescription>{tool.description}</CardDescription>
            </CardHeader>
            <CardFooter className="pt-2">
              <Button 
                variant="default" 
                onClick={() => navigate(tool.path)}
                className="w-full"
              >
                Open Tool
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <DiagramSection />

      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-6">About Summarize It</h2>
        <ProjectIntroduction />
      </div>
    </LayoutWithFooter>
  );
};

export default Dashboard;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Book, ArrowLeft, CheckCircle, AlertCircle, Server, Database, Shield, Cpu, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/PageHeader";
import NavBar from "@/components/NavBar";

const BlackBook = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("project");

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28">
        <div className="flex items-center gap-4 mb-6">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <PageHeader 
            title="Black Book" 
            description="Essential project information, documentation, and references"
          />
        </div>

        <Tabs defaultValue="project" value={activeTab} onValueChange={handleTabChange} className="mb-8">
          <TabsList className="mb-6">
            <TabsTrigger value="project">Project Overview</TabsTrigger>
            <TabsTrigger value="requirements">Requirements</TabsTrigger>
            <TabsTrigger value="technical">Technical Details</TabsTrigger>
            <TabsTrigger value="references">References</TabsTrigger>
          </TabsList>

          <TabsContent value="project" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Project Name</h3>
                  <p className="text-muted-foreground">Summarize It - AI-Powered Content Summarization Platform</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Project Goals</h3>
                  <p className="text-muted-foreground">
                    Create a comprehensive platform that uses advanced AI to summarize various types of content (text, PDF, images, videos) and generate learning materials to enhance knowledge retention.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Key Features</h3>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    <li>Text summarization for articles, essays, and research papers</li>
                    <li>PDF document information extraction</li>
                    <li>Image content analysis and description</li>
                    <li>YouTube video summarization</li>
                    <li>FlashModes for generating learning materials</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Project Status</h3>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-muted-foreground">Initial development completed</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Project Timeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-500 flex items-center justify-center text-white mt-0.5">✓</div>
                    <div>
                      <h4 className="font-medium">Phase 1: Core Development</h4>
                      <p className="text-muted-foreground text-sm">Development of the core summarization features and user interface</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-blue-500 flex items-center justify-center text-white mt-0.5">→</div>
                    <div>
                      <h4 className="font-medium">Phase 2: AI Enhancement</h4>
                      <p className="text-muted-foreground text-sm">Improving AI models and adding more advanced features</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 mt-0.5">○</div>
                    <div>
                      <h4 className="font-medium">Phase 3: Scaling</h4>
                      <p className="text-muted-foreground text-sm">Optimizing for performance and handling larger volumes</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="requirements" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Functional Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Core Functionality</h3>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    <li>Users must be able to input text for summarization</li>
                    <li>System must allow PDF file uploads and extraction</li>
                    <li>System must process image uploads and provide content analysis</li>
                    <li>System must extract and summarize content from YouTube videos via URL</li>
                    <li>Users must be able to generate learning materials from any content</li>
                    <li>System must maintain a history of user interactions</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">User Management</h3>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    <li>Users must be able to create accounts and log in</li>
                    <li>System must maintain user profiles and preferences</li>
                    <li>Users must be able to access their history of summarizations</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Hardware Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Client Side</h3>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    <li><span className="font-medium text-foreground">Device:</span> Any modern device (desktop, laptop, tablet) capable of running a contemporary web browser</li>
                    <li><span className="font-medium text-foreground">Processor:</span> Dual-core processor or better (1.5 GHz+)</li>
                    <li><span className="font-medium text-foreground">Memory:</span> Minimum 4GB RAM recommended (8GB+ for processing larger files)</li>
                    <li><span className="font-medium text-foreground">Storage:</span> 1GB free space for browser cache and downloaded content</li>
                    <li><span className="font-medium text-foreground">Display:</span> 1280x720 or higher resolution</li>
                    <li><span className="font-medium text-foreground">Network:</span> Stable internet connection (1 Mbps+)</li>
                    <li><span className="font-medium text-foreground">Browser:</span> Modern browser with ES6+ support (Chrome, Firefox, Safari, Edge)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Server Side</h3>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    <li><span className="font-medium text-foreground">Hosting:</span> Cloud-based infrastructure with auto-scaling capabilities</li>
                    <li><span className="font-medium text-foreground">Processing:</span> Multi-core servers for handling AI model operations</li>
                    <li><span className="font-medium text-foreground">Memory:</span> Minimum 16GB RAM for server operations</li>
                    <li><span className="font-medium text-foreground">Storage:</span> SSD storage for database and file operations</li>
                    <li><span className="font-medium text-foreground">Network:</span> High-bandwidth connections for API communication</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="technical" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>System Architecture</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Front-End Architecture</h3>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    <li><span className="font-medium text-foreground">Framework:</span> React with TypeScript</li>
                    <li><span className="font-medium text-foreground">UI Library:</span> ShadCN UI components</li>
                    <li><span className="font-medium text-foreground">Styling:</span> Tailwind CSS for responsive design</li>
                    <li><span className="font-medium text-foreground">State Management:</span> React Context API and React Query</li>
                    <li><span className="font-medium text-foreground">Routing:</span> React Router for page navigation</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Back-End Architecture</h3>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    <li><span className="font-medium text-foreground">API Integration:</span> RESTful API communication with AI services</li>
                    <li><span className="font-medium text-foreground">Authentication:</span> JWT-based authentication system</li>
                    <li><span className="font-medium text-foreground">Database:</span> NoSQL database for user data and content storage</li>
                    <li><span className="font-medium text-foreground">File Storage:</span> Cloud-based object storage for files and media</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">AI Components</h3>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    <li><span className="font-medium text-foreground">Text Processing:</span> Natural Language Processing (NLP) models</li>
                    <li><span className="font-medium text-foreground">Image Analysis:</span> Computer Vision models</li>
                    <li><span className="font-medium text-foreground">Audio Processing:</span> Speech-to-Text for video content</li>
                    <li><span className="font-medium text-foreground">Question Generation:</span> ML models for creating learning materials</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col items-center p-4 border rounded-lg">
                    <Server className="h-10 w-10 text-primary mb-2" />
                    <h3 className="font-semibold">Architecture</h3>
                    <p className="text-sm text-center text-muted-foreground">Client-server with RESTful API communication</p>
                  </div>
                  
                  <div className="flex flex-col items-center p-4 border rounded-lg">
                    <Database className="h-10 w-10 text-primary mb-2" />
                    <h3 className="font-semibold">Data Storage</h3>
                    <p className="text-sm text-center text-muted-foreground">NoSQL database with cloud object storage</p>
                  </div>
                  
                  <div className="flex flex-col items-center p-4 border rounded-lg">
                    <Shield className="h-10 w-10 text-primary mb-2" />
                    <h3 className="font-semibold">Security</h3>
                    <p className="text-sm text-center text-muted-foreground">JWT authentication with data encryption</p>
                  </div>
                  
                  <div className="flex flex-col items-center p-4 border rounded-lg">
                    <Cpu className="h-10 w-10 text-primary mb-2" />
                    <h3 className="font-semibold">Processing</h3>
                    <p className="text-sm text-center text-muted-foreground">Distributed AI processing on cloud infrastructure</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="references" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Documentation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Technical Documentation</h3>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    <li>API Documentation</li>
                    <li>System Architecture Diagrams</li>
                    <li>Database Schema</li>
                    <li>Development Guidelines</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">User Documentation</h3>
                  <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                    <li>User Guide</li>
                    <li>Feature Tutorials</li>
                    <li>FAQ</li>
                    <li>Troubleshooting Guide</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>External Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Technology Resources</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-primary" />
                      <a href="https://react.dev/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        React Documentation
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-primary" />
                      <a href="https://tailwindcss.com/docs" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        Tailwind CSS Documentation
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-primary" />
                      <a href="https://ui.shadcn.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        ShadCN UI Documentation
                      </a>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Research Papers</h3>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Globe className="h-4 w-4 text-primary mt-1" />
                      <div>
                        <a href="#" className="text-primary hover:underline">
                          Advances in Text Summarization Techniques
                        </a>
                        <p className="text-xs text-muted-foreground">Journal of AI Research, 2023</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Globe className="h-4 w-4 text-primary mt-1" />
                      <div>
                        <a href="#" className="text-primary hover:underline">
                          Computer Vision Approaches for Content Analysis
                        </a>
                        <p className="text-xs text-muted-foreground">IEEE Transactions on Image Processing, 2022</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default BlackBook;

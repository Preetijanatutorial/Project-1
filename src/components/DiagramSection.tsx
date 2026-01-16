
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const DiagramSection = () => {
  const [activeTab, setActiveTab] = useState("flowchart");

  return (
    <div className="mb-16">
      <h2 className="text-2xl font-bold tracking-tight mb-6">Project Architecture</h2>
      
      <Tabs defaultValue="flowchart" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="mb-4">
          <TabsTrigger value="flowchart">Flowchart</TabsTrigger>
          <TabsTrigger value="sequence">Sequence Diagram</TabsTrigger>
          <TabsTrigger value="usecase">Use Case Diagram</TabsTrigger>
          <TabsTrigger value="architecture">Architecture</TabsTrigger>
          <TabsTrigger value="system-info">System Information</TabsTrigger>
        </TabsList>
        
        <TabsContent value="flowchart">
          <Card>
            <CardHeader>
              <CardTitle>Application Flowchart</CardTitle>
              <CardDescription>Visual representation of the application flow</CardDescription>
            </CardHeader>
            <CardContent className="overflow-auto">
              <div className="border rounded-md p-4 bg-white dark:bg-gray-900">
                <pre className="text-xs md:text-sm whitespace-pre overflow-x-auto font-mono">
{`
┌─────────────┐     ┌─────────┐     ┌───────────┐
│  Index Page │────▶│  Login  │────▶│ Dashboard │
└─────────────┘     └────┬────┘     └─────┬─────┘
                         │                │
                         ▼                ▼
                  ┌────────────┐    ┌──────────────┐
                  │Authentication│   │ Tool Selection│
                  └────────────┘    └──────┬───────┘
                         │                 │
                         │    ┌────────────┴──────┬───────────────┬────────────────┬────────────┐
                         │    │                   │               │                │            │
                         │    ▼                   ▼               ▼                ▼            ▼
                         │┌──────────────┐ ┌────────────┐ ┌───────────────┐ ┌────────────────┐┌───────────┐
                         ││Text Summarizer│ │PDF Summarizer│ │Image Summarizer│ │YouTube Summarizer││ FlashModes │
                         │└───────┬──────┘ └──────┬─────┘ └────────┬──────┘ └────────┬───────┘└─────┬─────┘
                         │        │               │               │                 │             │
                         │        └───────────────┴───────────────┴─────────────────┴─────────────┘
                         │                                       │
                         └───────────────────────────────────────┘
                                                │
                                                ▼
                                        ┌───────────────┐
                                        │History Storage│
                                        └───────┬───────┘
                                                │
                                                ▼
                                       ┌─────────────────┐
                                       │Content Presentation│
                                       └─────────────────┘
`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="sequence">
          <Card>
            <CardHeader>
              <CardTitle>Sequence Diagram</CardTitle>
              <CardDescription>Interactions between components over time</CardDescription>
            </CardHeader>
            <CardContent className="overflow-auto">
              <div className="border rounded-md p-4 bg-white dark:bg-gray-900">
                <pre className="text-xs md:text-sm whitespace-pre overflow-x-auto font-mono">
{`
┌─────┐          ┌─────────────┐          ┌──────────┐          ┌───────────┐
│User │          │App Interface│          │Gemini API│          │Local Storage│
└──┬──┘          └──────┬──────┘          └────┬─────┘          └─────┬─────┘
   │                    │                      │                      │
   │   Login Request    │                      │                      │
   │───────────────────▶│                      │                      │
   │                    │                      │                      │
   │                    │    Store Login State │                      │
   │                    │─────────────────────────────────────────────▶
   │                    │                      │                      │
   │    Navigate to     │                      │                      │
   │     Dashboard      │                      │                      │
   │◀───────────────────│                      │                      │
   │                    │                      │                      │
   │  Select Tool (e.g. │                      │                      │
   │  Text Summarizer)  │                      │                      │
   │───────────────────▶│                      │                      │
   │                    │                      │                      │
   │ Enter Content & API│                      │                      │
   │      Settings      │                      │                      │
   │───────────────────▶│                      │                      │
   │                    │                      │                      │
   │                    │  API Request (text)  │                      │
   │                    │─────────────────────▶│                      │
   │                    │                      │                      │
   │                    │  Response (summary)  │                      │
   │                    │◀─────────────────────│                      │
   │                    │                      │                      │
   │                    │    Store in History  │                      │
   │                    │─────────────────────────────────────────────▶
   │                    │                      │                      │
   │ Display Summary &  │                      │                      │
   │    Options         │                      │                      │
   │◀───────────────────│                      │                      │
   │                    │                      │                      │
`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="usecase">
          <Card>
            <CardHeader>
              <CardTitle>Use Case Diagram</CardTitle>
              <CardDescription>Primary actions users can perform in the system</CardDescription>
            </CardHeader>
            <CardContent className="overflow-auto">
              <div className="border rounded-md p-4 bg-white dark:bg-gray-900">
                <pre className="text-xs md:text-sm whitespace-pre overflow-x-auto font-mono">
{`
                            ┌───────────────────────────────────────────┐
                            │            Summarize It System            │
                            │                                           │
 ┌─────┐                    │ ┌─────────────────────┐                   │
 │     │                    │ │                     │                   │
 │     │───────────────────▶│ │     Log In          │                   │
 │     │                    │ │                     │                   │
 │     │                    │ └─────────────────────┘                   │
 │     │                    │                                           │
 │     │                    │ ┌─────────────────────┐                   │
 │     │───────────────────▶│ │  Summarize Text     │                   │
 │     │                    │ │                     │                   │
 │     │                    │ └─────────────────────┘                   │
 │     │                    │                                           │
 │     │                    │ ┌─────────────────────┐                   │
 │     │───────────────────▶│ │ Summarize PDF       │                   │
 │     │                    │ │                     │                   │
 │     │                    │ └─────────────────────┘                   │
 │     │                    │                                           │
 │ User│                    │ ┌─────────────────────┐                   │
 │     │───────────────────▶│ │ Analyze Images      │                   │
 │     │                    │ │                     │                   │
 │     │                    │ └─────────────────────┘                   │
 │     │                    │                                           │
 │     │                    │ ┌─────────────────────┐                   │
 │     │───────────────────▶│ │ Summarize YouTube   │                   │
 │     │                    │ │                     │                   │
 │     │                    │ └─────────────────────┘                   │
 │     │                    │                                           │
 │     │                    │ ┌─────────────────────┐                   │
 │     │───────────────────▶│ │ Generate Questions  │                   │
 │     │                    │ │                     │                   │
 │     │                    │ └─────────────────────┘                   │
 └─────┘                    │                                           │
                            │                                           │
                            │                  ┌──────────────────────┐ │
 ┌─────────┐                │                  │                      │ │
 │         │                │                  │                      │ │
 │ Gemini  │◀──────────────────────────────────│ Process Content      │ │
 │   API   │                │                  │                      │ │
 │         │────────────────────────────────────▶                      │ │
 └─────────┘                │                  └──────────────────────┘ │
                            │                                           │
                            └───────────────────────────────────────────┘
`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="architecture">
          <Card>
            <CardHeader>
              <CardTitle>Architecture Diagram</CardTitle>
              <CardDescription>System components and their relationships</CardDescription>
            </CardHeader>
            <CardContent className="overflow-auto">
              <div className="border rounded-md p-4 bg-white dark:bg-gray-900">
                <pre className="text-xs md:text-sm whitespace-pre overflow-x-auto font-mono">
{`
┌─────────────────────────────────────────────────────────────────────────┐
│                               CLIENT LAYER                               │
├─────────────────────────────────────────────────────────────────────────┤
│ ┌───────────────────────────┐  ┌────────────────────────────────────┐   │
│ │      User Interface       │  │         UI Components              │   │
│ │                           │  │                                    │   │
│ │ - Dashboard               │  │ - NavBar                           │   │
│ │ - TextSummarizer          │  │ - PageHeader                       │   │
│ │ - PdfSummarizer           │  │ - Cards                            │   │
│ │ - ImageSummarizer         │  │ - Buttons                          │   │
│ │ - YoutubeSummarizer       │  │ - Forms                            │   │
│ │ - FlashModes              │  │ - Tabs                             │   │
│ └───────────────────────────┘  └────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        APPLICATION LOGIC LAYER                           │
├─────────────────────────────────────────────────────────────────────────┤
│ ┌───────────────────────────┐  ┌────────────────────────────────────┐   │
│ │    State Management       │  │     Authentication Logic           │   │
│ │                           │  │                                    │   │
│ │ - React Query             │  │ - localStorage token storage       │   │
│ │ - HistoryContext          │  │ - Protected Routes                 │   │
│ │ - Local Component State   │  │                                    │   │
│ └───────────────────────────┘  └────────────────────────────────────┘   │
│                                                                          │
│ ┌───────────────────────────────────────────────────────────────────┐   │
│ │                     Content Processing Logic                       │   │
│ │                                                                    │   │
│ │ - Input handling for different content types                       │   │
│ │ - Content validation                                               │   │
│ │ - Result formatting and display                                    │   │
│ └───────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                           UTILITIES LAYER                                │
├─────────────────────────────────────────────────────────────────────────┤
│ ┌───────────────────────────┐  ┌────────────────────────────────────┐   │
│ │    API Integration        │  │         Storage Utilities          │   │
│ │                           │  │                                    │   │
│ │ - geminiApi.ts            │  │ - localStorage for API keys        │   │
│ │ - Text/PDF/Image/YouTube  │  │ - localStorage for history         │   │
│ │   processing utilities    │  │ - PDF extraction utilities         │   │
│ └───────────────────────────┘  └────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         EXTERNAL SERVICES                                │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│                          Google Gemini API                               │
│                                                                          │
│  - Text processing capabilities                                          │
│  - Image analysis capabilities                                           │
│  - Content summarization                                                 │
│  - Question generation                                                   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system-info">
          <Card>
            <CardHeader>
              <CardTitle>System Information</CardTitle>
              <CardDescription>Technical specifications and implementation details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">System Overview</h3>
                <p className="text-muted-foreground">
                  Summarize It is a client-side web application that leverages Google's Gemini AI to process and analyze various content types. The application is built using modern web technologies and follows a component-based architecture.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Hardware Requirements</h3>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  <li><span className="font-medium text-foreground">Client Device:</span> Any modern device (desktop, laptop, tablet) capable of running a contemporary web browser</li>
                  <li><span className="font-medium text-foreground">Processor:</span> Dual-core processor or better (1.5 GHz+)</li>
                  <li><span className="font-medium text-foreground">Memory:</span> Minimum 4GB RAM recommended (8GB+ for processing larger files)</li>
                  <li><span className="font-medium text-foreground">Storage:</span> 1GB free space for browser cache and downloaded content</li>
                  <li><span className="font-medium text-foreground">Display:</span> 1280x720 or higher resolution</li>
                  <li><span className="font-medium text-foreground">Network:</span> Stable internet connection (1 Mbps+) for API communication</li>
                  <li><span className="font-medium text-foreground">Browser:</span> Modern browser with ES6+ support (Chrome, Firefox, Safari, Edge latest versions)</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Technical Stack</h3>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  <li><span className="font-medium text-foreground">Frontend Framework:</span> React with TypeScript</li>
                  <li><span className="font-medium text-foreground">Styling:</span> Tailwind CSS with shadcn/ui component library</li>
                  <li><span className="font-medium text-foreground">Routing:</span> React Router for navigation between pages</li>
                  <li><span className="font-medium text-foreground">State Management:</span> React Context API for global state (History)</li>
                  <li><span className="font-medium text-foreground">Build Tool:</span> Vite for fast development and optimized production builds</li>
                  <li><span className="font-medium text-foreground">AI Integration:</span> Google Gemini API for content processing</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">Data Flow</h3>
                <p className="text-muted-foreground">
                  1. User inputs content (text, PDF, image, YouTube URL) and selects processing options<br />
                  2. Application validates input and formats API request to Gemini<br />
                  3. Gemini API processes the content and returns results<br />
                  4. Results are formatted and displayed to the user<br />
                  5. Processed content is saved to local history storage
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">Security Considerations</h3>
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">API Key Management:</span> User-provided Gemini API keys are stored in browser localStorage, not on any server. The application does not transmit keys to any third parties other than Google for API requests.<br /><br />
                  <span className="font-medium text-foreground">Content Privacy:</span> Content processing happens via direct communication between the user's browser and Google's Gemini API. The application itself does not store user content on any central server.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Implementation Notes</h3>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  <li><span className="font-medium text-foreground">Authentication:</span> Simple client-side authentication using localStorage</li>
                  <li><span className="font-medium text-foreground">History Management:</span> Content history is stored in localStorage with a HistoryContext provider</li>
                  <li><span className="font-medium text-foreground">Content Processing:</span> Each tool (Text, PDF, Image, YouTube) has its own dedicated page with specialized processing logic</li>
                  <li><span className="font-medium text-foreground">Responsive Design:</span> UI is fully responsive using Tailwind CSS breakpoints</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Limitations</h3>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  <li>Processing large files may be limited by browser memory constraints</li>
                  <li>YouTube processing relies on provided transcripts or video metadata</li>
                  <li>API rate limits depend on the user's Gemini API tier</li>
                  <li>Processing capabilities are bound by Gemini API's current features</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Future Enhancements</h3>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  <li>Server-side processing for handling larger files</li>
                  <li>User accounts with cloud-based history storage</li>
                  <li>Enhanced content analysis with specialized models</li>
                  <li>Collaborative features for team-based content processing</li>
                  <li>Export functionality in multiple formats (PDF, DOCX, etc.)</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DiagramSection;

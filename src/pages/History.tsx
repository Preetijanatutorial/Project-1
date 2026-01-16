
import React, { useState } from "react";
import { format } from "date-fns";
import { ChevronDown, ChevronUp, Clock, Search, Trash2, FileText, BookText, Image, Youtube } from "lucide-react";
import { useHistory, SummaryType, HistoryItem } from "@/contexts/HistoryContext";
import NavBar from "@/components/NavBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/components/ui/use-toast";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const History = () => {
  const { history, removeFromHistory, clearHistory } = useHistory();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  // Filter history based on search query
  const filteredHistory = history.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleDelete = (item: HistoryItem) => {
    setSelectedItem(item);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedItem) {
      removeFromHistory(selectedItem.id);
      toast({
        title: "Deleted",
        description: "The summary has been removed from your history.",
      });
    }
    setIsDeleteDialogOpen(false);
  };

  const confirmClearAll = () => {
    clearHistory();
    toast({
      title: "History Cleared",
      description: "All summaries have been removed from your history.",
    });
    setIsClearDialogOpen(false);
  };

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: "The summary has been copied to your clipboard.",
    });
  };

  const getTypeIcon = (type: SummaryType) => {
    switch (type) {
      case 'text':
        return <FileText className="h-4 w-4" />;
      case 'pdf':
        return <BookText className="h-4 w-4" />;
      case 'image':
        return <Image className="h-4 w-4" />;
      case 'youtube':
        return <Youtube className="h-4 w-4" />;
    }
  };

  const getTypeName = (type: SummaryType) => {
    switch (type) {
      case 'text':
        return 'Text';
      case 'pdf':
        return 'PDF';
      case 'image':
        return 'Image';
      case 'youtube':
        return 'YouTube';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">History</h1>
            <p className="text-muted-foreground text-lg">
              Review and manage your past summaries
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search summaries..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <Button 
              variant="destructive" 
              size="sm"
              onClick={() => setIsClearDialogOpen(true)}
              disabled={history.length === 0}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear History
            </Button>
          </div>
          
          <Tabs defaultValue="all" className="mb-6">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="text">Text</TabsTrigger>
              <TabsTrigger value="pdf">PDF</TabsTrigger>
              <TabsTrigger value="image">Image</TabsTrigger>
              <TabsTrigger value="youtube">YouTube</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all">
              <HistoryTable 
                items={filteredHistory} 
                expandedItems={expandedItems}
                toggleExpand={toggleExpand}
                handleDelete={handleDelete}
                handleCopyToClipboard={handleCopyToClipboard}
                getTypeIcon={getTypeIcon}
                getTypeName={getTypeName}
              />
            </TabsContent>
            
            <TabsContent value="text">
              <HistoryTable 
                items={filteredHistory.filter(item => item.type === 'text')} 
                expandedItems={expandedItems}
                toggleExpand={toggleExpand}
                handleDelete={handleDelete}
                handleCopyToClipboard={handleCopyToClipboard}
                getTypeIcon={getTypeIcon}
                getTypeName={getTypeName}
              />
            </TabsContent>
            
            <TabsContent value="pdf">
              <HistoryTable 
                items={filteredHistory.filter(item => item.type === 'pdf')} 
                expandedItems={expandedItems}
                toggleExpand={toggleExpand}
                handleDelete={handleDelete}
                handleCopyToClipboard={handleCopyToClipboard}
                getTypeIcon={getTypeIcon}
                getTypeName={getTypeName}
              />
            </TabsContent>
            
            <TabsContent value="image">
              <HistoryTable 
                items={filteredHistory.filter(item => item.type === 'image')} 
                expandedItems={expandedItems}
                toggleExpand={toggleExpand}
                handleDelete={handleDelete}
                handleCopyToClipboard={handleCopyToClipboard}
                getTypeIcon={getTypeIcon}
                getTypeName={getTypeName}
              />
            </TabsContent>
            
            <TabsContent value="youtube">
              <HistoryTable 
                items={filteredHistory.filter(item => item.type === 'youtube')} 
                expandedItems={expandedItems}
                toggleExpand={toggleExpand}
                handleDelete={handleDelete}
                handleCopyToClipboard={handleCopyToClipboard}
                getTypeIcon={getTypeIcon}
                getTypeName={getTypeName}
              />
            </TabsContent>
          </Tabs>
          
          {history.length === 0 && (
            <Card className="border border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Clock className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-1">No History Found</h3>
                <p className="text-muted-foreground text-center max-w-md">
                  Start using the summarization tools to save your history. Your summaries will appear here.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Summary</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this summary? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      
      {/* Clear All Confirmation Dialog */}
      <AlertDialog open={isClearDialogOpen} onOpenChange={setIsClearDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear All History</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to clear your entire summary history? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmClearAll} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Clear All
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

interface HistoryTableProps {
  items: HistoryItem[];
  expandedItems: Set<string>;
  toggleExpand: (id: string) => void;
  handleDelete: (item: HistoryItem) => void;
  handleCopyToClipboard: (text: string) => void;
  getTypeIcon: (type: SummaryType) => JSX.Element;
  getTypeName: (type: SummaryType) => string;
}

const HistoryTable = ({ 
  items, 
  expandedItems, 
  toggleExpand, 
  handleDelete, 
  handleCopyToClipboard,
  getTypeIcon,
  getTypeName
}: HistoryTableProps) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No summaries found.
      </div>
    );
  }

  return (
    <div className="border rounded-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Type</TableHead>
            <TableHead className="min-w-[250px]">Title</TableHead>
            <TableHead className="w-[180px]">Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <React.Fragment key={item.id}>
              <TableRow 
                className="cursor-pointer"
                onClick={() => toggleExpand(item.id)}
              >
                <TableCell className="font-medium flex items-center gap-1">
                  {getTypeIcon(item.type)}
                  <span>{getTypeName(item.type)}</span>
                </TableCell>
                <TableCell>{item.title}</TableCell>
                <TableCell>{format(new Date(item.timestamp), "MMM d, yyyy h:mm a")}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleCopyToClipboard(item.summary)}
                    >
                      <span className="sr-only">Copy</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clipboard">
                        <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
                      </svg>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(item)}
                    >
                      <span className="sr-only">Delete</span>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpand(item.id);
                      }}
                    >
                      <span className="sr-only">Expand</span>
                      {expandedItems.has(item.id) ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
              {expandedItems.has(item.id) && (
                <TableRow>
                  <TableCell colSpan={4} className="p-0">
                    <div className="bg-muted/40 p-4 text-sm">
                      <div className="whitespace-pre-wrap">{item.summary}</div>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </React.Fragment>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default History;

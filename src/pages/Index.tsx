import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FileUpload } from "@/components/FileUpload";
import { CodeEditor } from "@/components/CodeEditor";
import { useToast } from "@/hooks/use-toast";
import { Sparkles } from "lucide-react";

const Index = () => {
  const [file, setFile] = useState<File | null>(null);
  const [textInput, setTextInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [codeContent, setCodeContent] = useState("");
  const [docsContent, setDocsContent] = useState("");
  const [showEditors, setShowEditors] = useState(false);
  const { toast } = useToast();

  const simulateCodeGeneration = async () => {
    const sampleCode = `# AI-Generated Python Application
# Generated from project description

import os
import sys
from typing import List, Dict, Any

class ProjectManager:
    """Main project management class."""
    
    def __init__(self, name: str):
        self.name = name
        self.tasks = []
        
    def add_task(self, task: Dict[str, Any]) -> None:
        """Add a new task to the project."""
        self.tasks.append(task)
        print(f"Task added: {task['name']}")
        
    def list_tasks(self) -> List[Dict[str, Any]]:
        """Return all tasks in the project."""
        return self.tasks
        
    def complete_task(self, task_id: int) -> None:
        """Mark a task as complete."""
        if task_id < len(self.tasks):
            self.tasks[task_id]['status'] = 'completed'
            print(f"Task {task_id} completed!")

def main():
    """Main execution function."""
    project = ProjectManager("AI Code Lab")
    
    # Add sample tasks
    project.add_task({
        'name': 'Initialize project',
        'status': 'pending'
    })
    
    project.add_task({
        'name': 'Generate documentation',
        'status': 'pending'
    })
    
    # List and complete tasks
    print("\\nCurrent tasks:")
    for idx, task in enumerate(project.list_tasks()):
        print(f"{idx}: {task['name']} - {task['status']}")
    
    project.complete_task(0)

if __name__ == "__main__":
    main()`;

    const lines = sampleCode.split('\n');
    setCodeContent("");
    
    for (let i = 0; i < lines.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 80));
      setCodeContent(prev => prev + lines[i] + '\n');
    }
  };

  const simulateDocsGeneration = async () => {
    const sampleDocs = `# Project Documentation

## Overview
This AI-generated Python application provides a robust project management system with task tracking capabilities.

## Features
- **Task Management**: Create, list, and complete tasks
- **Project Organization**: Organize work into structured projects
- **Status Tracking**: Monitor task completion status

## Installation
\`\`\`bash
pip install -r requirements.txt
\`\`\`

## Usage

### Basic Example
\`\`\`python
from project_manager import ProjectManager

# Create a new project
project = ProjectManager("My Project")

# Add tasks
project.add_task({
    'name': 'Setup environment',
    'status': 'pending'
})
\`\`\`

## API Reference

### ProjectManager Class
The main class for managing projects and tasks.

**Methods:**
- \`add_task(task: Dict)\`: Adds a new task
- \`list_tasks()\`: Returns all tasks
- \`complete_task(task_id: int)\`: Marks task as complete

## Architecture
The application follows a modular design pattern with clear separation of concerns.

## Contributing
Contributions are welcome! Please follow the standard pull request process.

## License
MIT License - See LICENSE file for details.`;

    const lines = sampleDocs.split('\n');
    setDocsContent("");
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    for (let i = 0; i < lines.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 60));
      setDocsContent(prev => prev + lines[i] + '\n');
    }
  };

  const handleGenerate = async () => {
    if (!file && !textInput.trim()) {
      toast({
        title: "Input Required",
        description: "Please upload a file or enter a project description.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    setShowEditors(true);
    setCodeContent("");
    setDocsContent("");

    try {
      await Promise.all([
        simulateCodeGeneration(),
        simulateDocsGeneration()
      ]);
      
      toast({
        title: "Generation Complete!",
        description: "Your code and documentation are ready to download."
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadCode = () => {
    const blob = new Blob([codeContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'generated_code.py';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadDocs = () => {
    const blob = new Blob([docsContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'documentation.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-3 text-gradient">
            CodeWeaver UI
          </h1>
          <p className="text-muted-foreground text-lg">
            AI-Powered Multi-Agent Code & Documentation Generator
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6 animate-fade-in">
            <div className="bg-card rounded-lg border border-border p-6 space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Project Input
                </h2>
                <FileUpload onFileSelect={setFile} />
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or</span>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Describe Your Project
                </label>
                <Textarea
                  placeholder="Enter your project description here... Be as detailed as possible about the requirements, features, and functionality you need."
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  className="min-h-[200px] bg-input border-border resize-none"
                />
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg glow-cyan"
              >
                {isGenerating ? (
                  <>
                    <span className="animate-pulse-glow">Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate Code & Docs
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            {showEditors ? (
              <>
                <CodeEditor
                  title="Code Generation Agent"
                  icon="🧠"
                  content={codeContent}
                  isGenerating={isGenerating && codeContent !== ""}
                  onDownload={downloadCode}
                  downloadLabel="Download .py"
                  accentColor="cyan"
                />
                <CodeEditor
                  title="Documentation Agent"
                  icon="💬"
                  content={docsContent}
                  isGenerating={isGenerating && docsContent !== ""}
                  onDownload={downloadDocs}
                  downloadLabel="Download .md"
                  accentColor="purple"
                />
              </>
            ) : (
              <div className="flex items-center justify-center h-full min-h-[400px] bg-card/30 rounded-lg border-2 border-dashed border-border">
                <p className="text-muted-foreground text-center px-6">
                  Upload a file or enter a description to start generating code and documentation
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;

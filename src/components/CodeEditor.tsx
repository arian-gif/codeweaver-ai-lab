import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";

interface CodeEditorProps {
  title: string;
  icon: string;
  content: string;
  isGenerating: boolean;
  onDownload: () => void;
  downloadLabel: string;
  accentColor: "cyan" | "purple";
}

export const CodeEditor = ({
  title,
  icon,
  content,
  isGenerating,
  onDownload,
  downloadLabel,
  accentColor
}: CodeEditorProps) => {
  const editorRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.scrollTop = editorRef.current.scrollHeight;
    }
  }, [content]);

  const glowClass = accentColor === "cyan" ? "glow-cyan" : "glow-purple";
  const borderClass = accentColor === "cyan" ? "border-primary/30" : "border-secondary/30";

  return (
    <div className={`bg-card rounded-lg border-2 ${borderClass} overflow-hidden animate-slide-up transition-all ${isGenerating ? glowClass : ""}`}>
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/50 backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <h3 className="font-semibold">{title}</h3>
          {isGenerating && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="w-3 h-3 animate-spin" />
              <span className="animate-pulse-glow">Generating...</span>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDownload}
          disabled={!content || isGenerating}
          className="gap-2"
        >
          <Download className="w-4 h-4" />
          {downloadLabel}
        </Button>
      </div>
      <div
        ref={editorRef}
        className="p-4 h-[400px] overflow-y-auto font-mono text-sm bg-[hsl(var(--code-bg))] whitespace-pre-wrap"
      >
        {content || (
          <span className="text-muted-foreground">
            Waiting for generation to start...
          </span>
        )}
        {isGenerating && <span className="inline-block w-2 h-4 ml-1 bg-primary animate-pulse-glow" />}
      </div>
    </div>
  );
};

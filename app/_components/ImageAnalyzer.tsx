"use client";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Loader2, RotateCw, Sparkles, Upload } from "lucide-react";
import { ChangeEvent, use, useRef, useState } from "react";
import { textGenerator } from "../lib/textGenerator";
import ReactMarkdown from "react-markdown";
import { imageAnalyzer } from "../lib/imageAnalyzer";

const ImageAnalyzer = () => {
  const [image, setImage] = useState<File | null>(null);
  const [value, setValue] = useState<string>("");
  const [preview, setPreview] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);

  const onHandleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;
    if (event.target.files && event.target.files[0]) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setValue("");
    }
  };

  const onClick = async () => {
    if (!image) return;
    setLoading(true);

    const response = await imageAnalyzer(image, image.type);
    setValue(response);

    setLoading(false);
  };

  const onReset = () => {
    setImage(null);
    setPreview("");
    setValue("");
    setLoading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") onClick();
  };

  return (
    <Card className="p-5 w-full max-w-sm flex flex-col gap-3">
      <CardHeader className="p-0 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-muted-foreground" />
          <CardTitle className="text-sm font-medium leading-none">
            Image analyzer
          </CardTitle>
        </div>
        <button
          onClick={onReset}
          className="text-muted-foreground cursor-pointer hover:text-foreground transition-colors p-1 rounded-md hover:bg-muted"
          title="Reset"
        >
          <RotateCw size={13} />
        </button>
      </CardHeader>

      <p className="text-xs text-muted-foreground leading-relaxed">
        Upload a food photo and AI will identify the ingredients.
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={loading}
          className="flex-1 flex items-center gap-2 text-xs border border-zinc-200 rounded-md px-3 py-2 bg-zinc-50 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 hover:border-zinc-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed truncate"
        >
          <Upload size={12} className="shrink-0" />
          <span className="truncate">
            {image ? image.name : "Choose an image..."}
          </span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          placeholder="e.g. Beef mongolian noodle soup"
          onChange={onHandleChange}
          disabled={loading}
        />
        <Button
          className="text-xs px-3 py-2 h-auto cursor-pointer bg-zinc-700 hover:bg-zinc-800 shrink-0"
          onClick={onClick}
          disabled={loading}
        >
          {loading ? <Loader2 size={12} className="animate-spin" /> : "Analyze"}
        </Button>
      </div>
      {preview && (
        <div className="rounded-lg border border-zinc-100 overflow-hidden">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-50 object-cover"
          />
        </div>
      )}
      <hr className="border-zinc-100" />

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <FileText size={13} className="text-muted-foreground shrink-0" />
          <span className="text-xs font-medium text-foreground">
            Identified ingredients
          </span>
        </div>

        {!value && !loading && (
          <p className="text-xs text-muted-foreground">
            Upload an image above to identify its ingredients.
          </p>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-200 py-8 text-muted-foreground">
            <Loader2 size={18} className="animate-spin" />
            <p className="text-xs">Analyzing ingredients...</p>
          </div>
        )}

        {value && !loading && (
          <div className="rounded-lg border border-zinc-100 bg-zinc-50 px-3 py-2.5 text-xs text-foreground leading-relaxed prose prose-xs max-w-none overflow-auto max-h-52">
            <ReactMarkdown>{value}</ReactMarkdown>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ImageAnalyzer;

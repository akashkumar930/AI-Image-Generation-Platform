import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/auth-context";
import { Sparkles, Download, Wand2, AlertCircle, Loader2, ImageIcon } from "lucide-react";

const GenerateImage = () => {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [images, setImages] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const { token } = useAuth();

  // Fetch previously generated images on mount
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/images", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (data.success && data.data) {
          setImages(data.data.map((img) => ({
            id: img._id,
            url: img.url,
            prompt: img.prompt,
          })));
        }
      } catch (_) {
        // silently ignore — history is non-critical
      } finally {
        setLoadingHistory(false);
      }
    };
    if (token) fetchImages();
    else setLoadingHistory(false);
  }, [token]);

  const handleGenerate = async () => {
    if (!prompt || prompt.length <= 2) {
      setError("Please provide a valid prompt (at least 3 characters).");
      return;
    }
    setError("");
    setIsGenerating(true);
    try {
      const res = await fetch("http://localhost:4000/api/images", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Failed to generate image");
      setImages((prev) => [{ id: data.data._id || Date.now(), url: data.data.url, prompt: data.data.prompt }, ...prev]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = async (url, index) => {
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `imagine-${index + 1}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      // Fallback: open in new tab
      window.open(url, "_blank");
    }
  };

  return (
    <section className="flex w-full max-w-4xl flex-col gap-8">
      {/* Hero */}
      <div className="text-center">
        <div className="pill-badge mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5">
          <Sparkles size={12} className="text-violet-500 dark:text-violet-400" />
          <span className="text-xs font-semibold tracking-widest text-violet-600 uppercase dark:text-violet-400">Powered by Gemini AI</span>
        </div>
        <h1 className="text-hero-gradient mb-3 text-[clamp(2rem,5vw,3rem)] font-black leading-tight tracking-tighter">
          Turn Words Into<br />Stunning Images
        </h1>
        <p className="mx-auto max-w-lg text-base text-gray-500 dark:text-zinc-400">
          Describe anything — from photorealistic scenes to surreal art. Press{" "}
          <kbd className="rounded border border-violet-500/30 bg-violet-100 px-1.5 py-0.5 text-xs text-violet-700 dark:bg-violet-600/20 dark:text-violet-300">Ctrl+Enter</kbd>{" "}
          to generate.
        </p>
      </div>

      {/* Prompt textarea */}
      <div className="relative">
        <textarea
          className="brand-input min-h-32 w-full resize-y rounded-2xl px-5 py-4 text-[0.95rem] leading-relaxed"
          placeholder="A futuristic cityscape at golden hour, with flying cars and neon lights reflecting off rain-soaked streets..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => { if (e.ctrlKey && e.key === "Enter") handleGenerate(); }}
        />
        <span className="pointer-events-none absolute bottom-3 right-4 text-xs text-gray-400 dark:text-zinc-600">
          {prompt.length} chars
        </span>
      </div>

      {/* Generate button */}
      <div className="flex justify-center">
        <button
          onClick={handleGenerate}
          disabled={isGenerating || !prompt || prompt.length <= 2}
          className="glow-btn flex cursor-pointer items-center gap-2 rounded-full px-10 py-3.5 text-base font-bold text-white"
        >
          {isGenerating ? (
            <><Loader2 size={18} className="animate-spin" /><span>Generating...</span></>
          ) : (
            <><Wand2 size={18} /><span>Generate Image</span></>
          )}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 rounded-2xl border border-red-400/30 bg-red-50 px-5 py-3.5 text-sm text-red-600 dark:border-red-500/30 dark:bg-red-500/8 dark:text-red-400">
          <AlertCircle size={16} className="shrink-0" />
          {error}
        </div>
      )}

      {/* Skeleton while generating */}
      {isGenerating && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
          {[1, 2].map((i) => (
            <div key={i} className="flex aspect-square animate-pulse items-center justify-center rounded-2xl border border-violet-500/15 bg-gradient-to-br from-violet-100 to-pink-100 dark:from-violet-600/10 dark:to-pink-600/10">
              <ImageIcon size={32} className="text-violet-300 dark:text-violet-500/30" />
            </div>
          ))}
        </div>
      )}

      {/* Gallery */}
      {!isGenerating && images.length > 0 && (
        <div>
          <h2 className="mb-4 flex items-center gap-2 text-[1.05rem] font-bold text-violet-700 dark:text-violet-300">
            <ImageIcon size={16} /> Your Images ({images.length})
          </h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
            {images.map((img, index) => (
              <div key={img.id} className="group relative aspect-square overflow-hidden rounded-2xl border border-violet-500/20 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-[0_16px_48px_rgba(124,58,237,0.25)]">
                <img src={img.url} alt={img.prompt} className="block h-full w-full object-cover" />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-violet-200/90">{img.prompt}</p>
                  <button onClick={() => downloadImage(img.url, index)} className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-violet-500/50 bg-violet-600/30 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-violet-600/50">
                    <Download size={12} /> Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {!isGenerating && !loadingHistory && images.length === 0 && (
        <div className="flex flex-col items-center rounded-3xl border border-dashed border-violet-300 bg-violet-50/50 px-8 py-16 text-center dark:border-violet-500/20 dark:bg-violet-600/[0.03]">
          <div className="mb-5 flex h-18 w-18 items-center justify-center rounded-full bg-violet-100 dark:bg-violet-600/12">
            <Wand2 size={26} className="text-violet-500 dark:text-violet-400" />
          </div>
          <p className="mb-2 text-base font-semibold text-gray-600 dark:text-zinc-400">Your gallery is empty</p>
          <p className="text-sm text-gray-400 dark:text-zinc-500">Enter a prompt above and hit Generate Image to create your first masterpiece</p>
        </div>
      )}
    </section>
  );
};

export default GenerateImage;

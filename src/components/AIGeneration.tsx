import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Image as ImageIcon, Film, Loader2, Download, Send } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

export default function AIGeneration() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [mode, setMode] = useState<'image' | 'video'>('image');
  const [status, setStatus] = useState('');

  const generateImage = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setStatus('Initializing Nano Banana 2...');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
            imageSize: "1K"
          }
        }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          setGeneratedImage(imageUrl);
          setStatus('Image generated successfully!');
          break;
        }
      }
    } catch (error) {
      console.error('Error generating image:', error);
      setStatus('Failed to generate image. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const generateVideo = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setStatus('Initializing Veo 3.1...');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      setStatus('Generating video... this may take a few minutes.');
      
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        // Fetch the video with the API key
        const videoResponse = await fetch(downloadLink, {
          method: 'GET',
          headers: {
            'x-goog-api-key': process.env.GEMINI_API_KEY!,
          },
        });
        const blob = await videoResponse.blob();
        const videoUrl = URL.createObjectURL(blob);
        setGeneratedVideo(videoUrl);
        setStatus('Video generated successfully!');
      }
    } catch (error) {
      console.error('Error generating video:', error);
      setStatus('Failed to generate video. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="glass-card p-8 hover:border-accent/50 transition-all duration-500">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold flex items-center space-x-2">
          <Sparkles className="w-6 h-6 text-accent" />
          <span>AI CREATIVE STUDIO</span>
        </h3>
        <div className="flex bg-white/5 p-1 rounded-xl">
          <button
            onClick={() => setMode('image')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              mode === 'image' ? 'bg-accent text-white' : 'text-white/40 hover:text-white'
            }`}
          >
            <ImageIcon className="w-4 h-4 inline mr-2" />
            IMAGE
          </button>
          <button
            onClick={() => setMode('video')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              mode === 'video' ? 'bg-accent text-white' : 'text-white/40 hover:text-white'
            }`}
          >
            <Film className="w-4 h-4 inline mr-2" />
            VIDEO
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-xs font-mono text-white/40 uppercase mb-2">Prompt</label>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-accent transition-colors resize-none pr-12"
              placeholder={mode === 'image' ? "A futuristic robot painting a canvas..." : "A cinematic shot of a neon city at night..."}
              rows={3}
            />
            <button
              onClick={mode === 'image' ? generateImage : generateVideo}
              disabled={isGenerating || !prompt}
              className="absolute bottom-4 right-4 p-2 bg-accent rounded-lg hover:neon-glow disabled:opacity-50 disabled:hover:shadow-none transition-all"
            >
              {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {status && (
          <p className="text-xs font-mono text-white/40 animate-pulse">
            {status}
          </p>
        )}

        <div className="aspect-video bg-black/40 rounded-xl border border-white/5 flex items-center justify-center overflow-hidden relative group">
          {mode === 'image' ? (
            generatedImage ? (
              <>
                <img src={generatedImage} alt="AI Generated" className="w-full h-full object-contain" />
                <a
                  href={generatedImage}
                  download="ai-image.png"
                  className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-accent"
                >
                  <Download className="w-5 h-5" />
                </a>
              </>
            ) : (
              <div className="text-center text-white/20">
                <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p className="text-sm font-mono uppercase tracking-widest">Awaiting Generation</p>
              </div>
            )
          ) : (
            generatedVideo ? (
              <>
                <video src={generatedVideo} controls className="w-full h-full" />
                <a
                  href={generatedVideo}
                  download="ai-video.mp4"
                  className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-accent"
                >
                  <Download className="w-5 h-5" />
                </a>
              </>
            ) : (
              <div className="text-center text-white/20">
                <Film className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p className="text-sm font-mono uppercase tracking-widest">Awaiting Generation</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

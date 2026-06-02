"use client";

import { useState, useEffect, useRef } from "react";

export function useAICoach(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  isPaused: boolean = false
) {
  const [suggestion, setSuggestion] = useState<string>("Analyzing scene...");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Create an off-screen canvas once
    if (typeof document !== "undefined" && !canvasRef.current) {
      canvasRef.current = document.createElement("canvas");
    }

    const captureAndAnalyze = async () => {
      if (!videoRef.current || !canvasRef.current || isAnalyzing || isPaused) return;
      
      const video = videoRef.current;
      // Ensure video is playing and has dimensions
      if (video.videoWidth === 0 || video.videoHeight === 0) return;

      setIsAnalyzing(true);

      try {
        // Compress frame: limit max dimension to 512px
        const maxDim = 512;
        let width = video.videoWidth;
        let height = video.videoHeight;
        
        if (width > height) {
          if (width > maxDim) {
            height = Math.round(height * (maxDim / width));
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round(width * (maxDim / height));
            height = maxDim;
          }
        }

        const canvas = canvasRef.current;
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
           setIsAnalyzing(false);
           return;
        }

        // Draw current video frame to canvas
        ctx.drawImage(video, 0, 0, width, height);

        // Convert to highly compressed JPEG base64
        const base64Image = canvas.toDataURL("image/jpeg", 0.5);

        // Send to our backend API route
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ image: base64Image }),
        });

        const data = await response.json();

        if (!response.ok) {
           throw new Error(data.error || `API error: ${response.status}`);
        }
        
        if (data && data.instruction) {
          setSuggestion(data.instruction);
        }

      } catch (error) {
        console.error("AI analysis failed:", error);
        // Don't update UI immediately on transient errors to avoid flicker
      } finally {
        setIsAnalyzing(false);
      }
    };

    // Run interval every 4 seconds
    const intervalId = setInterval(captureAndAnalyze, 4000);
    
    // Initial immediate call
    captureAndAnalyze();

    return () => clearInterval(intervalId);
  }, [videoRef, isPaused]); // isAnalyzing is intentionally omitted from deps to avoid resetting interval

  return { suggestion, isAnalyzing };
}

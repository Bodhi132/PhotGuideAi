"use client";

import { useEffect, useRef, useState } from "react";
import { useAICoach } from "@/hooks/useAICoach";
import HUDOverlay from "./HUDOverlay";
import PermissionModal from "./PermissionModal";
import { useCameraSetup } from "@/hooks/useCameraSetup";

export default function CameraViewport() {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Local UI state
  const [showGrid, setShowGrid] = useState(true);
  const [isAIPaused, setIsAIPaused] = useState(false);

  const { 
    stream, 
    error, 
    isRequesting, 
    requestPermission, 
    toggleCamera, 
    toggleTorch, 
    hasTorch, 
    isTorchOn 
  } = useCameraSetup();
  
  const { suggestion } = useAICoach(videoRef, isAIPaused);

  // Bind the MediaStream to the video element when it becomes available
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  // Render the soft-ask or error state if we don't have an active stream
  if (!stream) {
    return (
      <PermissionModal 
        onRequest={() => requestPermission()} 
        isRequesting={isRequesting}
        error={error} 
      />
    );
  }

  // Active Camera View
  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden animate-[fadeIn_0.5s_ease-out_both]">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="h-full w-full object-cover"
      />
      
      <HUDOverlay 
        suggestion={suggestion} 
        showGrid={showGrid}
        onToggleGrid={() => setShowGrid(prev => !prev)}
        isAIPaused={isAIPaused}
        onToggleAI={() => setIsAIPaused(prev => !prev)}
        onToggleCamera={toggleCamera}
        hasTorch={hasTorch}
        isTorchOn={isTorchOn}
        onToggleTorch={toggleTorch}
      />
    </div>
  );
}

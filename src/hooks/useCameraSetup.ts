"use client";

import { useState, useCallback, useRef, useEffect } from "react";

interface CameraSetupState {
  stream: MediaStream | null;
  error: string | null;
  isRequesting: boolean;
  facingMode: "environment" | "user";
  isTorchOn: boolean;
  hasTorch: boolean;
}

export function useCameraSetup() {
  const [state, setState] = useState<CameraSetupState>({
    stream: null,
    error: null,
    isRequesting: false,
    facingMode: "environment",
    isTorchOn: false,
    hasTorch: false,
  });
  const streamRef = useRef<MediaStream | null>(null);

  // Sync state with ref for cleanup
  useEffect(() => {
    streamRef.current = state.stream;
  }, [state.stream]);

  const requestPermission = useCallback(async (mode: "environment" | "user" = "environment") => {
    setState((prev) => ({ ...prev, isRequesting: true, error: null }));

    try {
      // 1. Environment & Capability Validation
      if (typeof window !== "undefined" && !window.isSecureContext) {
        throw new Error(
          "Camera access requires a secure context (HTTPS or localhost)."
        );
      }

      if (
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        throw new Error(
          "Your browser does not support camera access."
        );
      }

      // Stop existing stream if we are switching cameras
      if (streamRef.current) {
         streamRef.current.getTracks().forEach((track) => track.stop());
      }

      // 5. Catching the Promise: Request the stream
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: mode,
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      });

      // Check for torch capability
      const track = mediaStream.getVideoTracks()[0];
      const capabilities = track.getCapabilities ? track.getCapabilities() : {};
      const hasTorchSupport = !!(capabilities as any).torch;

      setState({
        stream: mediaStream,
        error: null,
        isRequesting: false,
        facingMode: mode,
        hasTorch: hasTorchSupport,
        isTorchOn: false,
      });
    } catch (err: any) {
      let errorMessage = "Failed to access camera.";
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        errorMessage = "Camera access was denied. Please allow it in your browser settings.";
      } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
        errorMessage = "No camera found on your device.";
      } else if (err.message) {
        errorMessage = err.message;
      }

      setState({
        stream: null,
        error: errorMessage,
        isRequesting: false,
        facingMode: mode,
        hasTorch: false,
        isTorchOn: false,
      });
    }
  }, []);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      setState((prev) => ({ ...prev, stream: null, isTorchOn: false, hasTorch: false }));
    }
  }, []);

  const toggleCamera = useCallback(() => {
    const newMode = state.facingMode === "environment" ? "user" : "environment";
    requestPermission(newMode);
  }, [state.facingMode, requestPermission]);

  const toggleTorch = useCallback(async () => {
    if (!state.stream || !state.hasTorch) return;
    
    const track = state.stream.getVideoTracks()[0];
    if (!track) return;

    try {
      const newTorchState = !state.isTorchOn;
      await track.applyConstraints({
        advanced: [{ torch: newTorchState } as any]
      });
      setState((prev) => ({ ...prev, isTorchOn: newTorchState }));
    } catch (err) {
      console.error("Failed to toggle torch:", err);
    }
  }, [state.stream, state.hasTorch, state.isTorchOn]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
         streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return { ...state, requestPermission, stopStream, toggleCamera, toggleTorch };
}

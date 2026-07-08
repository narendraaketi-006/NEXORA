"use client";

import { useRef, useState } from "react";

type UseVoiceProps = {
  onFinalText: (text: string) => void;
};

export default function useVoice({
  onFinalText,
}: UseVoiceProps) {
  const recognitionRef = useRef<any>(null);
  const silenceTimer = useRef<NodeJS.Timeout | null>(null);

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<
    "idle" | "listening" | "processing"
  >("idle");

  //----------------------------
  // Format speech nicely
  //----------------------------

  const formatText = (text: string) => {
    let output = text.trim();

    output = output.replace(/\s+/g, " ");

    if (output.length > 0) {
      output =
        output.charAt(0).toUpperCase() +
        output.slice(1);
    }

    if (
      output &&
      !/[.!?]$/.test(output)
    ) {
      output += ".";
    }

    return output;
  };

  //----------------------------
  // Start Listening
  //----------------------------

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Speech Recognition not supported.");
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    const recognition =
      new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.continuous = true;

    recognition.interimResults = true;

    let finalTranscript = "";

    recognition.onstart = () => {
      setStatus("listening");
      setIsListening(true);
      setTranscript("");
      setError("");
    };

    recognition.onresult = (event: any) => {
      let interim = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        const result =
          event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalTranscript += result + " ";
        } else {
          interim += result;
        }
      }

      setTranscript(finalTranscript + interim);

      //------------------------
      // Adaptive Silence
      //------------------------

      if (silenceTimer.current) {
        clearTimeout(
          silenceTimer.current
        );
      }

      const delay =
        finalTranscript.length > 60
          ? 4000
          : 3000;

      silenceTimer.current =
        setTimeout(() => {
          recognition.stop();
        }, delay);
    };

    recognition.onerror = () => {
      setError(
        "Voice recognition failed."
      );
      setIsListening(false);
      setStatus("idle");
    };

    recognition.onend = () => {
      setIsListening(false);
      setStatus("processing");

      const text =
        formatText(finalTranscript);

      if (text.length > 0) {
        setTranscript(text);
      } else {
        setStatus("idle");
      }
    };

    recognitionRef.current =
      recognition;

    recognition.start();
  };

  //----------------------------
  // Retry
  //----------------------------

  const retryListening = () => {
    stopListening();
    startListening();
  };

  //----------------------------
  // Cancel
  //----------------------------

  const cancelListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    setTranscript("");
    setStatus("idle");
    setIsListening(false);
  };

  //----------------------------
  // Stop
  //----------------------------

  const stopListening = () => {
    recognitionRef.current?.stop();
  };

  //----------------------------
  // Accept Transcript
  //----------------------------

  const confirmTranscript = () => {
    if (!transcript.trim()) return;

    onFinalText(transcript);

    setTranscript("");
    setStatus("idle");
  };

  return {
    transcript,

    status,

    error,

    isListening,

    startListening,

    stopListening,

    retryListening,

    cancelListening,

    confirmTranscript,
  };
}
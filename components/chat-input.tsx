"use client"

import type React from "react"
import { useState, useEffect, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { VoiceInputButton } from "./voice-input-button"
import { useVoiceRecognition } from "@/hooks/use-voice-recognition"
import { Send, Loader2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface ChatInputProps {
  onSendMessage: (message: string) => void
  isLoading: boolean
  disabled?: boolean
}

type VoiceLang = "ja-JP" | "en-US"

const VOICE_LANGUAGES: { value: VoiceLang; label: string; flag: string }[] = [
  { value: "ja-JP", label: "Japanese", flag: "JP" },
  { value: "en-US", label: "English", flag: "US" },
]

export function ChatInput({ onSendMessage, isLoading, disabled }: ChatInputProps) {
  const [input, setInput] = useState("")
  const [voiceLang, setVoiceLang] = useState<VoiceLang>("ja-JP")

  const { isListening, transcript, isSupported, error, startListening, stopListening, clearTranscript, setLanguage } =
    useVoiceRecognition()

  useEffect(() => {
    setLanguage(voiceLang)
  }, [voiceLang, setLanguage])

  useEffect(() => {
    if (transcript) {
      setInput(transcript)
    }
  }, [transcript])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isLoading) {
      if (isListening) {
        stopListening()
      }
      onSendMessage(input.trim())
      setInput("")
      clearTranscript()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const currentLang = VOICE_LANGUAGES.find((l) => l.value === voiceLang)

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-2">
      {error && <p className="text-sm text-destructive px-2">{error}</p>}
      {isListening && (
        <p className="text-sm text-muted-foreground px-2 animate-pulse">Listening ({currentLang?.label})...</p>
      )}
      <div className="flex gap-2 items-end">
        <div className="flex-1 relative">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            className="min-h-[56px] max-h-[200px] resize-none pr-12 bg-input/50"
            disabled={isLoading || disabled}
            rows={1}
          />
        </div>
        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" title="Select voice language">
                <span className="text-xs font-bold">{currentLang?.flag}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {VOICE_LANGUAGES.map((lang) => (
                <DropdownMenuItem
                  key={lang.value}
                  onClick={() => setVoiceLang(lang.value)}
                  className={voiceLang === lang.value ? "bg-accent" : ""}
                >
                  <span className="mr-2">{lang.flag}</span>
                  {lang.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <VoiceInputButton
            isListening={isListening}
            isSupported={isSupported}
            onStartListening={startListening}
            onStopListening={stopListening}
            disabled={isLoading || disabled}
            language={voiceLang}
          />
          <Button type="submit" size="icon" disabled={!input.trim() || isLoading || disabled}>
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </Button>
        </div>
      </div>
    </form>
  )
}

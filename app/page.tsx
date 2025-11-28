"use client"

import { useState } from "react"
import { ChatContainer } from "@/components/chat-container"
import { WeatherLookupPanel } from "@/components/weather-lookup-panel"
import { CloudSun, Moon, Sun, MessageSquare, Home } from "lucide-react"
import { Button } from "@/components/ui/button"

type ViewType = "home" | "chat" | "weather"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

export default function HomePage() {
  const [isDark, setIsDark] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [currentView, setCurrentView] = useState<ViewType>("home")

  const toggleTheme = () => {
    setIsDark((prev) => {
      const newValue = !prev
      document.documentElement.classList.toggle("dark", newValue)
      return newValue
    })
  }

  const sendMessage = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages.map((m) => ({ role: m.role, content: m.content })), { role: "user", content: text }],
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get response")
      }

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response || "I couldn't generate a response. Please try again.",
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Failed to send message:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCurrentView("home")}
              className={currentView === "home" ? "bg-accent" : ""}
            >
              <Home className="w-5 h-5" />
            </Button>
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <CloudSun className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">Weather & Chat Assistant</h1>
              <p className="text-xs text-muted-foreground">Weather lookup & AI chat</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {currentView === "home" && (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <div className="text-center space-y-6 max-w-lg">
              <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                <CloudSun className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Welcome</h2>
              <p className="text-muted-foreground">
                Check weather for any location or chat with our AI assistant. Supports Japanese and English voice input.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" onClick={() => setCurrentView("weather")} className="gap-2">
                  <CloudSun className="w-5 h-5" />
                  Weather Lookup
                </Button>
                <Button size="lg" variant="outline" onClick={() => setCurrentView("chat")} className="gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Chat with AI
                </Button>
              </div>
            </div>
          </div>
        )}

        {currentView === "weather" && (
          <div className="flex-1 flex flex-col items-center p-4 md:p-8">
            <div className="w-full max-w-md">
              <WeatherLookupPanel />
            </div>
          </div>
        )}

        {currentView === "chat" && (
          <div className="flex-1 flex flex-col min-h-0">
            <ChatContainer messages={messages} isLoading={isLoading} onSendMessage={sendMessage} />
          </div>
        )}
      </main>

      <footer className="border-t border-border py-3 px-4 text-center">
        <p className="text-xs text-muted-foreground">
          Weather: OpenWeatherMap | AI: Google Gemini | Supports Japanese & English
        </p>
      </footer>
    </div>
  )
}

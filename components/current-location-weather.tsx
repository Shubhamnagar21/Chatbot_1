"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation, Loader2, MapPin, Thermometer, Droplets, Wind } from "lucide-react"
import type { WeatherData } from "@/lib/types"
import { getWeatherIconUrl } from "@/lib/weather-api"

interface CurrentLocationWeatherProps {
  onUseWeather: (location: string) => void
}

export function CurrentLocationWeather({ onUseWeather }: CurrentLocationWeatherProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchCurrentLocationWeather = useCallback(async () => {
    setLoading(true)
    setError(null)

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser")
      setLoading(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords
          const response = await fetch(`/api/weather?lat=${latitude}&lon=${longitude}`)

          if (!response.ok) {
            throw new Error("Failed to fetch weather")
          }

          const data = await response.json()
          setWeather(data)
        } catch (err) {
          setError("Failed to fetch weather for your location")
        } finally {
          setLoading(false)
        }
      },
      (err) => {
        setError(err.message || "Failed to get your location")
        setLoading(false)
      },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }, [])

  if (weather) {
    return (
      <Card className="w-full max-w-sm bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-medium text-sm">Your Location</span>
            </div>
            <span className="text-xs text-muted-foreground">{weather.location}</span>
          </div>

          <div className="flex items-center gap-4">
            <img
              src={getWeatherIconUrl(weather.icon) || "/placeholder.svg"}
              alt={weather.description}
              className="w-16 h-16"
            />
            <div className="flex-1">
              <div className="text-3xl font-bold">{weather.temperature}°C</div>
              <div className="text-sm text-muted-foreground capitalize">{weather.description}</div>
            </div>
          </div>

          <div className="flex justify-between mt-3 pt-3 border-t border-border/50 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Thermometer className="w-3 h-3" />
              Feels {weather.feelsLike}°C
            </div>
            <div className="flex items-center gap-1">
              <Droplets className="w-3 h-3" />
              {weather.humidity}%
            </div>
            <div className="flex items-center gap-1">
              <Wind className="w-3 h-3" />
              {weather.windSpeed} m/s
            </div>
          </div>

          <Button onClick={() => onUseWeather(weather.location)} className="w-full mt-3" size="sm">
            Get recommendations for {weather.location}
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Button variant="outline" onClick={fetchCurrentLocationWeather} disabled={loading} className="gap-2 bg-transparent">
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Getting location...
        </>
      ) : (
        <>
          <Navigation className="w-4 h-4" />
          Use current location
        </>
      )}
      {error && <span className="text-destructive text-xs ml-2">{error}</span>}
    </Button>
  )
}

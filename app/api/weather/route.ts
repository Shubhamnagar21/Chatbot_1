import { NextResponse } from "next/server"

const OPENWEATHERMAP_API_KEY = process.env.OPENWEATHERMAP_API_KEY || ""
const OPENWEATHERMAP_BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const location = searchParams.get("location")
  const lat = searchParams.get("lat")
  const lon = searchParams.get("lon")

  if (!location && (!lat || !lon)) {
    return NextResponse.json({ error: "Please provide a location or coordinates" }, { status: 400 })
  }

  if (!OPENWEATHERMAP_API_KEY) {
    return NextResponse.json({ error: "OPENWEATHERMAP_API_KEY is not configured" }, { status: 500 })
  }

  try {
    let apiUrl: string
    if (lat && lon) {
      apiUrl = `${OPENWEATHERMAP_BASE_URL}?lat=${lat}&lon=${lon}&appid=${OPENWEATHERMAP_API_KEY}&units=metric&lang=en`
    } else {
      apiUrl = `${OPENWEATHERMAP_BASE_URL}?q=${encodeURIComponent(location!)}&appid=${OPENWEATHERMAP_API_KEY}&units=metric&lang=en`
    }

    const response = await fetch(apiUrl)

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json({ error: `Weather data not found for the specified location` }, { status: 404 })
      }
      throw new Error(`Weather API error: ${response.statusText}`)
    }

    const data = await response.json()

    const weatherData = {
      location: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      windSpeed: data.wind.speed,
      pressure: data.main.pressure,
      visibility: data.visibility / 1000,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      timezone: data.timezone,
      coordinates: {
        lat: data.coord.lat,
        lon: data.coord.lon,
      },
    }

    return NextResponse.json(weatherData)
  } catch (error) {
    console.error("Weather API Error:", error)
    return NextResponse.json({ error: "Failed to fetch weather data" }, { status: 500 })
  }
}

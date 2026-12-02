import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'

export interface MapPin {
  id: number
  title: string
  subtitle: string
  lat: number
  lng: number
}

const tileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
const tileAttribution =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

const pinIcon = L.divIcon({
  className: 'catch-pin',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -18],
})

/** Builds the popup with DOM nodes and textContent, so a species name is never read as HTML. */
function buildPopup(pin: MapPin, openCatch: (path: string) => void): HTMLElement {
  const popup = document.createElement('div')

  const title = document.createElement('strong')
  title.textContent = pin.title

  const subtitle = document.createElement('div')
  subtitle.textContent = pin.subtitle

  const link = document.createElement('a')
  link.href = `/catch/${pin.id}/edit`
  link.textContent = 'Open catch'
  link.className = 'inline-block py-2 font-semibold underline'
  link.addEventListener('click', (event) => {
    event.preventDefault()
    openCatch(link.pathname)
  })

  popup.append(title, subtitle, link)
  return popup
}

/** Pass a memoised pins array, because a new array rebuilds the map. */
export function useCatchMap(pins: MapPin[]) {
  const containerRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const map = L.map(container)
    L.tileLayer(tileUrl, { attribution: tileAttribution, maxZoom: 19 }).addTo(map)

    const bounds = L.latLngBounds([])
    for (const pin of pins) {
      L.marker([pin.lat, pin.lng], { icon: pinIcon, title: pin.title, alt: pin.title })
        .bindPopup(buildPopup(pin, navigate))
        .addTo(map)
      bounds.extend([pin.lat, pin.lng])
    }

    map.fitBounds(bounds, { padding: [48, 48], maxZoom: 15 })

    return () => {
      map.remove()
    }
  }, [pins, navigate])

  return containerRef
}

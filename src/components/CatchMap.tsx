import { useCatchMap, type MapPin } from '../hooks/useCatchMap'

interface CatchMapProps {
  pins: MapPin[]
}

export default function CatchMap({ pins }: CatchMapProps) {
  const mapRef = useCatchMap(pins)

  // z-0 keeps the map's own layers below the bottom navigation.
  return (
    <div
      ref={mapRef}
      role="region"
      aria-label="Map of your catches"
      className="relative z-0 h-[calc(100dvh-16rem)] min-h-72 overflow-hidden rounded-2xl ring-1 ring-loch-100 md:h-[calc(100dvh-12rem)] dark:ring-loch-600"
    />
  )
}

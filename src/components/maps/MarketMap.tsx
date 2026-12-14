import { markets } from '@/data/mock'
import { comparisonRows } from '@/services/api'
import { useEffect, useState } from 'react'
import { MapContainer, Marker, Popup, TileLayer, Circle } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Link } from 'react-router-dom'
import { formatInrExact } from '@/utils/format'

const farmerApprox: [number, number] = [20.006, 73.79]

function pin(color: string) {
  return L.divIcon({
    className: '',
    html: `<div style="width:16px;height:16px;border-radius:99px;background:${color};border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,.35)"></div>`,
    iconSize: [16, 16],
  })
}

export function MarketMap({
  cropId = 'tomato',
  quantityKg = 1000,
  marketIds,
}: {
  cropId?: string
  quantityKg?: number
  marketIds?: string[]
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  if (!ready) return <div className="h-[360px] animate-pulse rounded-2xl bg-leaf-100" />
  const allowed = marketIds ? new Set(marketIds) : null
  const rows = comparisonRows(cropId, quantityKg).filter((r) => !allowed || allowed.has(r.market.id))
  const bestId = rows[0]?.market.id
  const center: [number, number] = rows[0]
    ? [rows[0].market.latitude, rows[0].market.longitude]
    : farmerApprox
  return (
    <MapContainer center={center} zoom={9} className="h-[360px] w-full" scrollWheelZoom={false}>
      <TileLayer attribution="&copy; OpenStreetMap" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Circle center={center} radius={4000} pathOptions={{ color: '#166534', fillOpacity: 0.08 }} />
      {rows.map((r) => (
        <Marker key={r.market.id} position={[r.market.latitude, r.market.longitude]} icon={pin(r.market.id === bestId ? '#ea580c' : '#166534')}>
          <Popup>
            <p className="font-semibold">{r.market.name}</p>
            <p>{formatInrExact(r.price.modal, 0)}/kg</p>
            <p>{r.market.distanceKm} km · {r.price.demand} demand</p>
            <p>Estimated net: {formatInrExact(r.net, 2)}/kg</p>
            <Link to={`/app/markets/${r.market.id}`} className="text-leaf-700 font-semibold">View Market</Link>
          </Popup>
        </Marker>
      ))}
      {markets.length === 0 && null}
    </MapContainer>
  )
}

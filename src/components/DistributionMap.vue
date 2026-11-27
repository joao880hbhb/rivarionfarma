<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const mapElement = ref(null)
let map

const locations = [
  { name: 'Indralaya (Pusat)', lat: -3.207805, lng: 104.654861, isHeadquarters: true },
  { name: 'Medan', lat: 3.5952, lng: 98.6722 },
  { name: 'Padang', lat: -0.9471, lng: 100.4172 },
  { name: 'Pekanbaru', lat: 0.5071, lng: 101.4478 },
  { name: 'Jambi', lat: -1.6101, lng: 103.6131 },
  { name: 'Bandar Lampung', lat: -5.3971, lng: 105.2668 },
  { name: 'Jakarta', lat: -6.2088, lng: 106.8456 },
  { name: 'Bandung', lat: -6.9175, lng: 107.6191 },
  { name: 'Semarang', lat: -6.9667, lng: 110.4167 },
  { name: 'Yogyakarta', lat: -7.7956, lng: 110.3695 },
  { name: 'Surabaya', lat: -7.2575, lng: 112.7521 },
  { name: 'Denpasar', lat: -8.65, lng: 115.2167 },
  { name: 'Pontianak', lat: -0.0263, lng: 109.3425 },
  { name: 'Banjarmasin', lat: -3.3194, lng: 114.5908 },
  { name: 'Balikpapan', lat: -1.2379, lng: 116.8529 },
  { name: 'Makassar', lat: -5.1477, lng: 119.4327 },
  { name: 'Manado', lat: 1.4748, lng: 124.8421 },
  { name: 'Ambon', lat: -3.6954, lng: 128.1814 },
  { name: 'Jayapura', lat: -2.5337, lng: 140.7181 },
]

onMounted(() => {
  if (!mapElement.value) return

  map = L.map(mapElement.value, {
    scrollWheelZoom: false,
    zoomControl: false,
  })

  L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    {
    attribution:
        'Tiles &copy; Esri, HERE, Garmin, Intermap, increment P Corp., GEBCO, USGS, FAO, NPS, NRCAN, GeoBase, IGN, Kadaster NL, Ordnance Survey, Esri Japan, METI, Esri China (Hong Kong), OpenStreetMap contributors, and the GIS User Community',
      maxZoom: 19,
    },
  ).addTo(map)

  L.control.zoom({ position: 'topright' }).addTo(map)
  L.control.scale({ position: 'bottomleft', imperial: false }).addTo(map)

  const markers = L.featureGroup()

  locations.forEach((location) => {
    const marker = L.circleMarker([location.lat, location.lng], {
      radius: location.isHeadquarters ? 8 : 6,
      color: '#ffffff',
      weight: 3,
      fillColor: location.isHeadquarters ? '#d946ef' : '#0f9eaa',
      fillOpacity: 1,
    })

    marker.bindTooltip(location.name, { direction: 'top', offset: [0, -7] })

    const popup = document.createElement('div')
    const title = document.createElement('strong')
    const description = document.createElement('p')
    title.textContent = location.name
    description.textContent = location.isHeadquarters
      ? 'Kantor pusat Rivarion Farma'
      : 'Contoh area jangkauan distribusi'
    popup.append(title, description)
    marker.bindPopup(popup)
    marker.addTo(markers)
  })

  markers.addTo(map)
  map.fitBounds(markers.getBounds(), { padding: [32, 32] })
})

onUnmounted(() => {
  map?.remove()
})
</script>

<template>
  <div
    ref="mapElement"
    class="distribution-map"
    role="application"
    aria-label="Peta interaktif ilustrasi jangkauan distribusi Rivarion Farma"
  ></div>
</template>

<style>
.distribution-map {
  min-height: 340px;
  height: clamp(24rem, 52vw, 36rem);
  background: #e8f0ed;
  font-family: inherit;
}

.distribution-map .leaflet-control-zoom {
  overflow: hidden;
  border: 0 !important;
  border-radius: 0.75rem;
  box-shadow: 0 8px 24px rgb(29 42 98 / 14%);
}

.distribution-map .leaflet-control-zoom a {
  color: #1d2a62 !important;
}

.distribution-map .leaflet-control-scale-line {
  border-color: #1d2a62;
  background: rgb(255 255 255 / 90%);
  color: #1d2a62;
}

.distribution-map .leaflet-popup-content-wrapper {
  border-radius: 0.9rem;
  box-shadow: 0 12px 32px rgb(29 42 98 / 18%);
}

.distribution-map .leaflet-popup-content {
  margin: 0.85rem 1rem;
  color: #1d2a62;
  font-size: 0.8rem;
}

.distribution-map .leaflet-popup-content p {
  margin: 0.25rem 0 0;
  color: #64748b;
}

.distribution-map .leaflet-tooltip {
  border: 0;
  border-radius: 0.5rem;
  background: #1d2a62;
  color: white;
  box-shadow: 0 6px 18px rgb(29 42 98 / 20%);
  font-size: 0.7rem;
  font-weight: 700;
}

.distribution-map .leaflet-tooltip-top::before {
  border-top-color: #1d2a62;
}
</style>

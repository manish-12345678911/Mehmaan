// Initialize a Leaflet map with OpenStreetMap tiles
// Uses Nominatim (free geocoding) to convert location name to coordinates
function initMap(location) {
  const mapEl = document.getElementById("map");
  if (!mapEl) return;

  // Default coordinates (India center) as fallback
  const defaultLat = 20.5937;
  const defaultLng = 78.9629;

  // Create the map with default view
  const map = L.map("map").setView([defaultLat, defaultLng], 5);

  // Add OpenStreetMap tiles (free, no API key needed)
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  // Geocode the location using Nominatim (free OpenStreetMap geocoder)
  if (location) {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}&limit=1`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          const lat = parseFloat(data[0].lat);
          const lng = parseFloat(data[0].lon);

          // Move map to the geocoded location
          map.setView([lat, lng], 14);

          // Add a marker with a popup
          const marker = L.marker([lat, lng]).addTo(map);
          marker.bindPopup(`<b>${location}</b>`).openPopup();
        } else {
          // If geocoding fails, show a message on the default map
          L.popup()
            .setLatLng([defaultLat, defaultLng])
            .setContent("Exact location will be provided after booking.")
            .openOn(map);
        }
      })
      .catch((err) => {
        console.error("Geocoding error:", err);
      });
  }
}

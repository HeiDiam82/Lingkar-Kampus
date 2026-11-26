export function buildLeafletMapHtml(
  initialLat: number,
  initialLng: number
): string {
  const safeLat = Number.isFinite(initialLat) ? initialLat : -7.0505;
  const safeLng = Number.isFinite(initialLng) ? initialLng : 110.44;

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    html, body, #map {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      background: #e2e8f0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .hint-pill {
      position: fixed;
      bottom: 12px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 999;
      background: rgba(15, 23, 42, 0.82);
      color: #ffffff;
      font-size: 12px;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 999px;
      white-space: nowrap;
      pointer-events: none;
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <div class="hint-pill">Tap peta atau geser pin biru</div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    (function () {
      var startLat = ${safeLat};
      var startLng = ${safeLng};
      var map = L.map('map', { zoomControl: true }).setView([startLat, startLng], 16);

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap'
      }).addTo(map);

      var marker = L.marker([startLat, startLng], { draggable: true }).addTo(map);

      function notifyParent(lat, lng) {
        var payload = JSON.stringify({ type: 'select', lat: lat, lng: lng });
        if (window.ReactNativeWebView && typeof window.ReactNativeWebView.postMessage === 'function') {
          window.ReactNativeWebView.postMessage(payload);
        }
        if (window.parent && window.parent !== window && typeof window.parent.postMessage === 'function') {
          window.parent.postMessage(payload, '*');
        }
      }

      map.on('click', function (e) {
        marker.setLatLng(e.latlng);
        notifyParent(e.latlng.lat, e.latlng.lng);
      });

      marker.on('dragend', function () {
        var pos = marker.getLatLng();
        notifyParent(pos.lat, pos.lng);
      });

      window.moveMapTo = function (lat, lng, zoom) {
        var nextZoom = typeof zoom === 'number' ? zoom : 17;
        marker.setLatLng([lat, lng]);
        map.setView([lat, lng], nextZoom, { animate: true });
      };

      window.addEventListener('message', function (event) {
        try {
          var data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
          if (data && data.type === 'moveTo' && typeof data.lat === 'number' && typeof data.lng === 'number') {
            window.moveMapTo(data.lat, data.lng, data.zoom);
          }
        } catch (err) {}
      });
    })();
  </script>
</body>
</html>`;
}

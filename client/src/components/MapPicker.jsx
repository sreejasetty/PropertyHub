import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import { useState, useEffect } from "react";
import L from "leaflet";

function LocationMarker({ setLocation }) {

  const [position, setPosition] = useState(null);

  useMapEvents({
    click: async (e) => {

      const lat = e.latlng.lat;
      const lng = e.latlng.lng;

      setPosition(e.latlng);

      // Reverse geocoding in English
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=en`
      );

      const data = await res.json();

      setLocation(data.display_name);
    }
  });

  return position ? <Marker position={position} /> : null;
}

function ChangeMapView({ location }) {

  const map = useMap();

  useEffect(() => {

    if (!location) return;

    const fetchLocation = async () => {

      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${location}&format=json&limit=1`
      );

      const data = await res.json();

      if (data.length > 0) {

        const lat = data[0].lat;
        const lon = data[0].lon;

        map.setView([lat, lon], 13);

      }

    };

    fetchLocation();

  }, [location]);

  return null;
}

function MapPicker({ setLocation, location }) {

  return (

    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={5}
      style={{ height: "300px", width: "100%" }}
      attributionControl={false}
    >

      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <LocationMarker setLocation={setLocation} />

      <ChangeMapView location={location} />

    </MapContainer>

  );
}

export default MapPicker;
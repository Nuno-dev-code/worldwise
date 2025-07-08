import {MapContainer, TileLayer, Marker, Popup} from 'react-leaflet';
import { useEffect, useState } from 'react';
import styles from './Map.module.css'; 
import {useCities} from '../contexts/CitiesContext';
import flagemojiToPNG from '../functions/flagToEmoji';
import { useNavigate } from 'react-router-dom';
import { useMap, useMapEvents } from 'react-leaflet/hooks';
import {useGeolocation} from '../hooks/useGeoLocation';
import Button from './Button';
import { useURLPosition } from '../hooks/useURLPosition';




function Map() {
    const [mapPosition, setMapPosition] = useState([0,0])
    const {
        isLoading: isLoadingPosition, 
        position: geolocationPosition, 
        getPosition
        } = useGeolocation();

    const [mapLat, mapLng] = useURLPosition();
  
    const {cities} = useCities();
   
useEffect(() => {
    if (mapLat && mapLng) setMapPosition([mapLat, mapLng]

    )},[mapLat, mapLng]

);

    useEffect(function() {
        if(geolocationPosition) setMapPosition([geolocationPosition.lat, geolocationPosition.lng])
    },[geolocationPosition])

    return (
        <div className={styles.mapContainer}>
            {!geolocationPosition && (<Button type='position' onClick={getPosition}>
                {isLoadingPosition ? "Loading..." : "Get your current position"}
            </Button>
        )}
            <MapContainer 
            center={mapPosition} 
            zoom={13} scrollWheelZoom={true} 
            className={styles.map}>
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.fr/hot/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
    {cities.map((city) => (
        <Marker position={[city.position.lat, city.position.lng]} key={city.id}>
      <Popup>
        <span>{flagemojiToPNG(city.emoji)}</span>
        <span>{city.cityName}</span>
      </Popup>
    </Marker>
))}
<ChangeCenter position ={mapPosition} />
<DetectClick />
  </MapContainer> 
        </div>
    )
}


function ChangeCenter({position}){
    const map = useMap()
    map.setView(position);
    return null;
}

function DetectClick() {
    const navigate = useNavigate();
    useMapEvents({
        click: (e) => {
            navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`)
        }
    })
}

export default Map
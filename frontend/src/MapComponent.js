
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

function MapComponent() {
  // estado para armazenar a posição (Inicia como 'null' até buscar os dados)
  const [posicao, setPosicao] = useState(null);
  const [nomeLocal, setNomeLocal] = useState('');

    // busca os dados do backend quando o componente montar
  useEffect(() => {
    axios.get('http://localhost:5000/api/localizacao')
      .then(response => {
        const { lat, lng, nome } = response.data;
        
        // atualiza o estado com as coordenadas e o nome
        setPosicao([lat, lng]);
        setNomeLocal(nome);
      })
      .catch(error => {
        console.error("Erro ao buscar dados do backend:", error);
      });
  }, []);

  // se a 'posicao' ainda for 'null', mostra uma mensagem de carregamento
  if (!posicao) {
    return <div>Carregando mapa e localização...</div>;
  }

  // renderiza o mapa e se a 'posicao' já existe, mostramos o mapa
  return (
    <MapContainer 
      center={posicao} 
      zoom={17} // nível de zoom
      style={{ height: '500px', width: '100%' }} // estilo do mapa
    >
      {}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* marcador fixo na posição da UniRV */}
      <Marker position={posicao}>
        <Popup>
          {}
          <b>{nomeLocal}</b>
        </Popup>
      </Marker>
    </MapContainer>
  );
}

export default MapComponent;
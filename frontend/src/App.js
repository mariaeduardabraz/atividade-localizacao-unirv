import 'leaflet/dist/leaflet.css';
import './App.css';
import MapComponent from './MapComponent';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Mapa da UniRV - Bloco 1</h1>
      </header>
      <MapComponent />
    </div>
  );
}

export default App;
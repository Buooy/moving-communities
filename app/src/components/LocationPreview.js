var React = require('react');
var L = require('leaflet');

class LocationPreview extends React.Component {
  constructor(props) {
    super(props);
    this._mapEl = null;
    this._map = null;
    this._setMapRef = this._setMapRef.bind(this);
  }

  componentDidMount() {
    this._initMap();
  }

  componentWillUnmount() {
    if (this._map) {
      this._map.remove();
      this._map = null;
    }
  }

  _setMapRef(el) {
    this._mapEl = el;
    if (el && !this._map) {
      this._initMap();
    }
  }

  _initMap() {
    if (this._map || !this._mapEl) return;
    var lat = this.props.lat;
    var lng = this.props.lng;
    if (!lat || !lng) return;

    this._map = L.map(this._mapEl, {
      center: [lat, lng],
      zoom: 15,
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      touchZoom: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      boxZoom: false,
      keyboard: false,
      tap: false
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(this._map);

    L.circleMarker([lat, lng], {
      radius: 6,
      fillColor: 'var(--color-primary)',
      color: '#fff',
      weight: 2,
      fillOpacity: 1
    }).addTo(this._map);
  }

  render() {
    var lat = this.props.lat;
    var lng = this.props.lng;
    if (!lat || !lng) return null;

    var height = this.props.height || 80;

    return React.createElement('div', {
      className: 'location-preview',
      'aria-hidden': 'true'
    },
      React.createElement('div', {
        ref: this._setMapRef,
        style: { width: '100%', height: height + 'px' }
      })
    );
  }
}

module.exports = LocationPreview;

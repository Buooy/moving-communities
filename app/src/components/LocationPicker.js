var React = require('react');
var L = require('leaflet');
var geocoding = require('../utils/geocoding');

var DEFAULT_LAT = 1.3025;
var DEFAULT_LNG = 103.9070;
var DEFAULT_ZOOM = 16;

class LocationPicker extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      address: '',
      loading: true,
      dragging: false,
      searchQuery: '',
      searchResults: [],
      searching: false,
      showResults: false
    };
    this._mapEl = null;
    this._map = null;
    this._searchDebounce = null;
    this._onConfirm = this._onConfirm.bind(this);
    this._onCancel = this._onCancel.bind(this);
    this._setMapRef = this._setMapRef.bind(this);
    this._onSearchChange = this._onSearchChange.bind(this);
    this._onSearchSelect = this._onSearchSelect.bind(this);
    this._clearSearch = this._clearSearch.bind(this);
  }

  componentDidMount() {
    if (this.props.visible) {
      this._initMap();
    }
  }

  componentDidUpdate(prevProps) {
    if (this.props.visible && !prevProps.visible) {
      var self = this;
      setTimeout(function () { self._initMap(); }, 50);
    }
    if (!this.props.visible && prevProps.visible) {
      this._destroyMap();
    }
  }

  componentWillUnmount() {
    this._destroyMap();
    geocoding.cancelPending();
    if (this._searchDebounce) {
      clearTimeout(this._searchDebounce);
      this._searchDebounce = null;
    }
  }

  _setMapRef(el) {
    this._mapEl = el;
  }

  _initMap() {
    if (this._map || !this._mapEl) return;

    var lat = this.props.initialLat || DEFAULT_LAT;
    var lng = this.props.initialLng || DEFAULT_LNG;
    var self = this;

    this._map = L.map(this._mapEl, {
      center: [lat, lng],
      zoom: DEFAULT_ZOOM,
      zoomControl: true,
      attributionControl: false
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(this._map);

    this._map.on('movestart', function () {
      self.setState({ dragging: true });
    });

    this._map.on('moveend', function () {
      self.setState({ dragging: false });
      var center = self._map.getCenter();
      self._reverseGeocode(center.lat, center.lng);
    });

    this._reverseGeocode(lat, lng);
  }

  _destroyMap() {
    if (this._map) {
      this._map.remove();
      this._map = null;
    }
  }

  _reverseGeocode(lat, lng) {
    var self = this;
    this.setState({ loading: true });
    geocoding.reverseGeocode(lat, lng, function (err, address) {
      self.setState({ address: address, loading: false });
    });
  }

  _onConfirm() {
    if (!this._map) return;
    var center = this._map.getCenter();
    if (this.props.onConfirm) {
      this.props.onConfirm({
        lat: center.lat,
        lng: center.lng,
        address: this.state.address || 'Selected location'
      });
    }
  }

  _onCancel() {
    if (this.props.onCancel) {
      this.props.onCancel();
    }
  }

  _onSearchChange(e) {
    var query = e.target.value;
    var self = this;

    this.setState({ searchQuery: query, showResults: query.length > 0 });

    if (this._searchDebounce) {
      clearTimeout(this._searchDebounce);
      this._searchDebounce = null;
    }

    if (!query.trim()) {
      this.setState({ searchResults: [], searching: false, showResults: false });
      return;
    }

    this.setState({ searching: true });

    this._searchDebounce = setTimeout(function () {
      geocoding.forwardGeocode(query, function (err, results) {
        self.setState({
          searchResults: results || [],
          searching: false
        });
      });
    }, 500);
  }

  _onSearchSelect(result) {
    if (this._map) {
      this._map.setView([result.lat, result.lng], 16);
    }
    this._clearSearch();
  }

  _clearSearch() {
    if (this._searchDebounce) {
      clearTimeout(this._searchDebounce);
      this._searchDebounce = null;
    }
    this.setState({
      searchQuery: '',
      searchResults: [],
      searching: false,
      showResults: false
    });
  }

  render() {
    if (!this.props.visible) return null;

    var containerClass = 'location-picker' + (this.state.dragging ? ' location-picker--dragging' : '');
    var addressClass = 'location-picker__address' + (this.state.loading ? ' location-picker__address--loading' : '');

    var searchDropdown = null;
    if (this.state.showResults) {
      var dropdownContent;
      if (this.state.searching) {
        dropdownContent = React.createElement('div', {
          className: 'location-picker__search-result location-picker__search-result--loading'
        }, 'Searching...');
      } else if (this.state.searchResults.length > 0) {
        var self = this;
        dropdownContent = this.state.searchResults.map(function (result, i) {
          return React.createElement('button', {
            key: i,
            className: 'location-picker__search-result',
            onClick: function () { self._onSearchSelect(result); }
          }, result.displayName);
        });
      }
      if (dropdownContent) {
        searchDropdown = React.createElement('div', {
          className: 'location-picker__search-results'
        }, dropdownContent);
      }
    }

    return React.createElement('div', { className: containerClass },
      React.createElement('div', { className: 'location-picker__header' },
        React.createElement('button', {
          className: 'location-picker__back',
          onClick: this._onCancel,
          'aria-label': 'Cancel location selection'
        }, '\u2190'),
        React.createElement('span', { className: 'location-picker__title' },
          this.props.title || 'Select Location'
        ),
        React.createElement('span', { className: 'location-picker__spacer' })
      ),

      React.createElement('div', { className: 'location-picker__search' },
        React.createElement('input', {
          className: 'location-picker__search-input',
          type: 'text',
          placeholder: 'Search for a place...',
          value: this.state.searchQuery,
          onChange: this._onSearchChange
        }),
        searchDropdown
      ),

      React.createElement('div', { className: 'location-picker__map' },
        React.createElement('div', {
          ref: this._setMapRef,
          style: { width: '100%', height: '100%' }
        }),
        React.createElement('div', { className: 'location-picker__pin' },
          React.createElement('svg', {
            viewBox: '0 0 24 36',
            fill: 'none',
            xmlns: 'http://www.w3.org/2000/svg'
          },
            React.createElement('path', {
              d: 'M12 0C5.372 0 0 5.372 0 12c0 9 12 24 12 24s12-15 12-24c0-6.628-5.372-12-12-12z',
              fill: 'var(--color-primary, #0891b2)'
            }),
            React.createElement('circle', {
              cx: '12',
              cy: '12',
              r: '5',
              fill: 'white'
            })
          )
        )
      ),

      React.createElement('div', { className: 'location-picker__bottom' },
        React.createElement('div', { className: addressClass },
          this.state.loading ? 'Finding address...' : this.state.address
        ),
        React.createElement('button', {
          className: 'location-picker__confirm',
          onClick: this._onConfirm
        }, 'Confirm Location')
      )
    );
  }
}

module.exports = LocationPicker;

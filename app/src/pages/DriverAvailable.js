var React = require('react');
var tripStore = require('../store/tripStore');
var PageHeader = require('../components/PageHeader');
var NavTabs = require('../components/NavTabs');
var TripCard = require('../components/TripCard');

var TABS = [
  { key: 'available', label: 'Available Trips', href: '#/driver/available' },
  { key: 'trips', label: 'My Trips', href: '#/driver/trips' }
];

class DriverAvailable extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      trips: tripStore.getTrips()
    };
    this._onStoreChange = this._onStoreChange.bind(this);
    this._onAccept = this._onAccept.bind(this);
  }

  componentDidMount() {
    this._unsubscribe = tripStore.subscribe(this._onStoreChange);
  }

  componentWillUnmount() {
    if (this._unsubscribe) {
      this._unsubscribe();
    }
  }

  _onStoreChange(trips) {
    this.setState({ trips: trips });
  }

  _onAccept(tripId) {
    tripStore.acceptTrip(tripId);
    window.location.hash = '#/driver/trips';
  }

  render() {
    var self = this;
    var pending = this.state.trips.filter(function (t) { return t.status === 'pending'; });

    return React.createElement('div', { className: 'page-container' },
      React.createElement(PageHeader, { title: 'Available Trips' }),
      React.createElement(NavTabs, {
        tabs: TABS,
        activeTab: 'available',
        ariaLabel: 'Driver navigation'
      }),
      React.createElement('main', null,
        pending.length === 0
          ? React.createElement('div', { className: 'empty-state' },
              React.createElement('p', { className: 'empty-state__text' }, 'No available trips at the moment.')
            )
          : React.createElement('div', null,
              pending.map(function (trip) {
                return React.createElement(TripCard, {
                  key: trip.id,
                  trip: trip,
                  viewMode: 'driver',
                  actionLabel: 'Accept Trip',
                  actionType: 'primary',
                  onAction: self._onAccept
                });
              })
            )
      )
    );
  }
}

module.exports = DriverAvailable;

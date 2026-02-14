var React = require('react');
var tripStore = require('../store/tripStore');
var PageHeader = require('../components/PageHeader');
var NavTabs = require('../components/NavTabs');
var TripCard = require('../components/TripCard');

var TABS = [
  { key: 'available', label: 'Available Trips', href: '#/driver/available' },
  { key: 'trips', label: 'My Trips', href: '#/driver/trips' }
];

class DriverTrips extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      trips: tripStore.getTrips()
    };
    this._onStoreChange = this._onStoreChange.bind(this);
    this._onComplete = this._onComplete.bind(this);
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

  _onComplete(tripId) {
    tripStore.completeTrip(tripId);
  }

  render() {
    var self = this;
    var myTrips = this.state.trips.filter(function (t) {
      return t.status === 'accepted' || t.status === 'completed';
    });

    return React.createElement('div', { className: 'page-container' },
      React.createElement(PageHeader, { title: 'My Trips' }),
      React.createElement(NavTabs, {
        tabs: TABS,
        activeTab: 'trips',
        ariaLabel: 'Driver navigation'
      }),
      React.createElement('main', null,
        myTrips.length === 0
          ? React.createElement('div', { className: 'empty-state' },
              React.createElement('p', { className: 'empty-state__text' }, 'You have not accepted any trips yet.'),
              React.createElement('a', {
                href: '#/driver/available',
                className: 'btn btn--primary',
                style: { marginTop: 16, display: 'inline-flex', textDecoration: 'none' }
              }, 'Browse available trips')
            )
          : React.createElement('div', null,
              myTrips.map(function (trip) {
                var actionLabel = null;
                var actionType = null;
                if (trip.status === 'accepted') {
                  actionLabel = 'Mark Complete';
                  actionType = 'success';
                }
                return React.createElement(TripCard, {
                  key: trip.id,
                  trip: trip,
                  viewMode: 'driver',
                  actionLabel: actionLabel,
                  actionType: actionType,
                  onAction: trip.status === 'accepted' ? self._onComplete : null
                });
              })
            )
      )
    );
  }
}

module.exports = DriverTrips;

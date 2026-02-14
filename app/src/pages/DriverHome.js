var React = require('react');
var tripStore = require('../store/tripStore');
var PageHeader = require('../components/PageHeader');
var TabToggle = require('../components/TabToggle');
var TripCard = require('../components/TripCard');

var TABS = [
  { key: 'available', label: 'Available Trips' },
  { key: 'my', label: 'My Trips' }
];

class DriverHome extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab: 'available',
      trips: tripStore.getTrips()
    };
    this._onStoreChange = this._onStoreChange.bind(this);
    this._onTabChange = this._onTabChange.bind(this);
    this._onAccept = this._onAccept.bind(this);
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

  _onTabChange(tab) {
    this.setState({ activeTab: tab });
  }

  _onAccept(tripId) {
    tripStore.acceptTrip(tripId);
    this.setState({ activeTab: 'my' });
  }

  _onComplete(tripId) {
    tripStore.completeTrip(tripId);
  }

  _renderAvailable() {
    var self = this;
    var pending = this.state.trips.filter(function (t) { return t.status === 'pending'; });

    if (pending.length === 0) {
      return React.createElement('div', { className: 'empty-state' },
        React.createElement('p', { className: 'empty-state__text' }, 'No available trips at the moment.')
      );
    }

    return React.createElement('div', null,
      pending.map(function (trip) {
        return React.createElement(TripCard, {
          key: trip.id,
          trip: trip,
          actionLabel: 'Accept Trip',
          actionType: 'primary',
          onAction: self._onAccept
        });
      })
    );
  }

  _renderMyTrips() {
    var self = this;
    var myTrips = this.state.trips.filter(function (t) {
      return t.status === 'accepted' || t.status === 'completed';
    });

    if (myTrips.length === 0) {
      return React.createElement('div', { className: 'empty-state' },
        React.createElement('p', { className: 'empty-state__text' }, 'You have not accepted any trips yet.')
      );
    }

    return React.createElement('div', null,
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
          actionLabel: actionLabel,
          actionType: actionType,
          onAction: trip.status === 'accepted' ? self._onComplete : null
        });
      })
    );
  }

  render() {
    return React.createElement('div', { className: 'page-container' },
      React.createElement(PageHeader, null),
      React.createElement(TabToggle, {
        tabs: TABS,
        activeTab: this.state.activeTab,
        onChange: this._onTabChange,
        ariaLabel: 'Driver views'
      }),
      React.createElement('main', null,
        this.state.activeTab === 'available' ? this._renderAvailable() : this._renderMyTrips()
      )
    );
  }
}

module.exports = DriverHome;

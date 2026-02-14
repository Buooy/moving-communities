var React = require('react');
var tripStore = require('../store/tripStore');
var PageHeader = require('../components/PageHeader');
var NavTabs = require('../components/NavTabs');
var TripCard = require('../components/TripCard');

var TABS = [
  { key: 'new', label: 'New Request', href: '#/user/new' },
  { key: 'requests', label: 'My Requests', href: '#/user/requests' }
];

class UserRequestList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      trips: tripStore.getTrips()
    };
    this._onStoreChange = this._onStoreChange.bind(this);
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

  render() {
    var trips = this.state.trips;

    return React.createElement('div', { className: 'page-container' },
      React.createElement(PageHeader, { title: 'My Requests' }),
      React.createElement(NavTabs, {
        tabs: TABS,
        activeTab: 'requests',
        ariaLabel: 'User navigation'
      }),
      React.createElement('main', null,
        trips.length === 0
          ? React.createElement('div', { className: 'empty-state' },
              React.createElement('p', { className: 'empty-state__text' }, 'No trip requests yet.'),
              React.createElement('a', {
                href: '#/user/new',
                className: 'btn btn--primary',
                style: { marginTop: 16, display: 'inline-flex', textDecoration: 'none' }
              }, 'Create your first request')
            )
          : React.createElement('div', null,
              trips.map(function (trip) {
                return React.createElement(TripCard, {
                  key: trip.id,
                  trip: trip,
                  viewMode: 'user'
                });
              })
            )
      )
    );
  }
}

module.exports = UserRequestList;

var React = require('react');
var LocationPreview = require('./LocationPreview');
var profileStore = require('../store/profileStore');

var MOBILITY_LABELS = {
  'ambulant': 'Ambulant',
  'walking-assisted': 'Walking-Assisted',
  'wheelchair': 'Wheelchair'
};

var STATUS_LABELS = {
  'pending': 'Pending',
  'accepted': 'Accepted',
  'completed': 'Completed'
};

var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function formatDate(dateStr, timeStr) {
  if (!dateStr) return '';
  var parts = dateStr.split('-');
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var y = parseInt(parts[0], 10);
  var m = parseInt(parts[1], 10) - 1;
  var d = parseInt(parts[2], 10);
  var dt = new Date(y, m, d);
  var dayName = DAYS[dt.getDay()];
  var month = months[m];

  var timeDisplay = '';
  if (timeStr) {
    var timeParts = timeStr.split(':');
    var hours = parseInt(timeParts[0], 10);
    var minutes = timeParts[1];
    var ampm = hours >= 12 ? 'PM' : 'AM';
    var displayHours = hours % 12 || 12;
    timeDisplay = ', ' + displayHours + ':' + minutes + ampm;
  }

  return d + ' ' + month + ' ' + y + ', ' + dayName + timeDisplay;
}

function formatCost(cost) {
  return '$' + cost.toFixed(2);
}

class TripCard extends React.Component {
  constructor(props) {
    super(props);
    this._handleAction = this._handleAction.bind(this);
  }

  _handleAction() {
    if (this.props.onAction) {
      this.props.onAction(this.props.trip.id);
    }
  }

  _renderPersonInfo() {
    var trip = this.props.trip;
    var viewMode = this.props.viewMode;
    var profile = null;

    if (viewMode === 'driver') {
      // Driver views: show the user who requested the trip
      if (trip.userId) {
        profile = profileStore.getProfile(trip.userId);
      }
    } else if (viewMode === 'user') {
      // User views: show the driver when trip is accepted or completed
      if ((trip.status === 'accepted' || trip.status === 'completed') && trip.driverId) {
        profile = profileStore.getProfile(trip.driverId);
      }
    }

    if (!profile) return null;

    var label = viewMode === 'driver' ? 'Requested by' : 'Driver';

    return React.createElement('div', { className: 'trip-card__person' },
      React.createElement('img', {
        className: 'trip-card__avatar',
        src: profile.avatarUrl,
        alt: profile.name,
        width: 32,
        height: 32
      }),
      React.createElement('div', { className: 'trip-card__person-info' },
        React.createElement('span', { className: 'trip-card__person-label' }, label),
        React.createElement('span', { className: 'trip-card__person-name' }, profile.name)
      )
    );
  }

  render() {
    var trip = this.props.trip;
    var actionLabel = this.props.actionLabel;
    var actionType = this.props.actionType || 'primary';

    var mobilityClass = 'badge badge--' + trip.mobilityType;
    var statusClass = 'badge badge--' + trip.status;

    var actionBtn = null;
    if (actionLabel) {
      var btnClass = 'btn btn--' + actionType;
      actionBtn = React.createElement('div', { className: 'trip-card__action' },
        React.createElement('button', {
          className: btnClass,
          onClick: this._handleAction,
          'aria-label': actionLabel + ' for trip from ' + trip.pickupLocation + ' to ' + trip.dropoffLocation
        }, actionLabel)
      );
    }

    var hasPickupCoords = trip.pickupLat && trip.pickupLng;
    var hasDropoffCoords = trip.dropoffLat && trip.dropoffLng;

    return React.createElement('div', { className: 'trip-card' },
      React.createElement('div', { className: 'trip-card__header' },
        React.createElement('span', {
          className: mobilityClass,
          'aria-label': 'Mobility type: ' + MOBILITY_LABELS[trip.mobilityType]
        }, MOBILITY_LABELS[trip.mobilityType]),
        React.createElement('span', {
          className: statusClass,
          'aria-label': 'Status: ' + (STATUS_LABELS[trip.status] || trip.status)
        }, STATUS_LABELS[trip.status] || trip.status)
      ),

      this._renderPersonInfo(),

      (hasPickupCoords || hasDropoffCoords)
        ? React.createElement('div', { className: 'trip-card__maps' },
            hasPickupCoords
              ? React.createElement(LocationPreview, {
                  lat: trip.pickupLat,
                  lng: trip.pickupLng,
                  height: 70
                })
              : null
          )
        : null,

      React.createElement('div', { className: 'trip-card__locations' },
        React.createElement('div', { className: 'trip-card__location' },
          React.createElement('span', { className: 'trip-card__location-label' }, 'From'),
          React.createElement('span', { className: 'trip-card__location-value' }, trip.pickupLocation)
        ),
        React.createElement('div', { className: 'trip-card__location' },
          React.createElement('span', { className: 'trip-card__location-label' }, 'To'),
          React.createElement('span', { className: 'trip-card__location-value' }, trip.dropoffLocation)
        )
      ),
      trip.notes
        ? React.createElement('div', { className: 'trip-card__notes' },
            React.createElement('span', { className: 'trip-card__notes-label' }, 'Notes'),
            React.createElement('span', { className: 'trip-card__notes-text' }, trip.notes)
          )
        : null,
      React.createElement('div', { className: 'trip-card__footer' },
        React.createElement('span', null, formatDate(trip.date, trip.time)),
        React.createElement('span', { className: 'trip-card__cost' }, formatCost(trip.estimatedCost))
      ),
      actionBtn
    );
  }
}

module.exports = TripCard;

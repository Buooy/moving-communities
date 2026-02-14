var React = require('react');
var tripStore = require('../store/tripStore');
var costUtil = require('../utils/cost');
var haversineUtil = require('../utils/haversine');
var PageHeader = require('../components/PageHeader');
var NavTabs = require('../components/NavTabs');
var MobilitySelector = require('../components/MobilitySelector');
var CostEstimate = require('../components/CostEstimate');
var LocationPicker = require('../components/LocationPicker');

var TABS = [
  { key: 'new', label: 'New Request', href: '#/user/new' },
  { key: 'requests', label: 'My Requests', href: '#/user/requests' }
];

var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function getTodayISO() {
  var d = new Date();
  var mm = String(d.getMonth() + 1);
  var dd = String(d.getDate());
  if (mm.length < 2) mm = '0' + mm;
  if (dd.length < 2) dd = '0' + dd;
  return d.getFullYear() + '-' + mm + '-' + dd;
}

function formatDateDisplay(isoStr) {
  if (!isoStr) return '';
  var parts = isoStr.split('-');
  var y = parseInt(parts[0], 10);
  var m = parseInt(parts[1], 10) - 1;
  var d = parseInt(parts[2], 10);
  var dt = new Date(y, m, d);
  return d + ' ' + MONTHS[m] + ' ' + y + ', ' + DAYS[dt.getDay()];
}

function getNearest15Min() {
  var now = new Date();
  var mins = now.getMinutes();
  var rounded = Math.ceil(mins / 15) * 15;
  var h = now.getHours();
  if (rounded >= 60) {
    rounded = 0;
    h = h + 1;
  }
  if (h >= 24) {
    h = 0;
  }
  var hh = String(h);
  var mm = String(rounded);
  if (hh.length < 2) hh = '0' + hh;
  if (mm.length < 2) mm = '0' + mm;
  return hh + ':' + mm;
}

function buildTimeOptions() {
  var options = [];
  for (var h = 0; h < 24; h++) {
    for (var m = 0; m < 60; m += 15) {
      var hh = String(h);
      var mm = String(m);
      if (hh.length < 2) hh = '0' + hh;
      if (mm.length < 2) mm = '0' + mm;
      var value = hh + ':' + mm;
      var hours12 = h % 12 || 12;
      var ampm = h >= 12 ? 'PM' : 'AM';
      var label = hours12 + ':' + mm + ' ' + ampm;
      options.push({ value: value, label: label });
    }
  }
  return options;
}

var TIME_OPTIONS = buildTimeOptions();

class UserNewRequest extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mobilityType: 'wheelchair',
      pickupLat: null,
      pickupLng: null,
      pickupAddress: '',
      dropoffLat: null,
      dropoffLng: null,
      dropoffAddress: '',
      date: getTodayISO(),
      time: getNearest15Min(),
      notes: '',
      errors: {},
      showPickupPicker: false,
      showDropoffPicker: false
    };
    this._onMobilityChange = this._onMobilityChange.bind(this);
    this._onInputChange = this._onInputChange.bind(this);
    this._onSubmit = this._onSubmit.bind(this);
    this._openPickupPicker = this._openPickupPicker.bind(this);
    this._openDropoffPicker = this._openDropoffPicker.bind(this);
    this._onPickupConfirm = this._onPickupConfirm.bind(this);
    this._onDropoffConfirm = this._onDropoffConfirm.bind(this);
    this._onPickerCancel = this._onPickerCancel.bind(this);
  }

  _onMobilityChange(type) {
    this.setState({ mobilityType: type });
  }

  _onInputChange(e) {
    var obj = {};
    obj[e.target.name] = e.target.value;
    var errors = Object.assign({}, this.state.errors);
    delete errors[e.target.name];
    obj.errors = errors;
    this.setState(obj);
  }

  _openPickupPicker() {
    this.setState({ showPickupPicker: true });
  }

  _openDropoffPicker() {
    this.setState({ showDropoffPicker: true });
  }

  _onPickupConfirm(location) {
    var errors = Object.assign({}, this.state.errors);
    delete errors.pickupLocation;
    this.setState({
      pickupLat: location.lat,
      pickupLng: location.lng,
      pickupAddress: location.address,
      showPickupPicker: false,
      errors: errors
    });
  }

  _onDropoffConfirm(location) {
    var errors = Object.assign({}, this.state.errors);
    delete errors.dropoffLocation;
    this.setState({
      dropoffLat: location.lat,
      dropoffLng: location.lng,
      dropoffAddress: location.address,
      showDropoffPicker: false,
      errors: errors
    });
  }

  _onPickerCancel() {
    this.setState({
      showPickupPicker: false,
      showDropoffPicker: false
    });
  }

  _onSubmit(e) {
    e.preventDefault();
    var state = this.state;
    var errors = {};

    if (!state.pickupLat) errors.pickupLocation = true;
    if (!state.dropoffLat) errors.dropoffLocation = true;
    if (!state.date) errors.date = true;
    if (!state.time) errors.time = true;

    if (Object.keys(errors).length > 0) {
      this.setState({ errors: errors });
      return;
    }

    tripStore.createTrip({
      mobilityType: state.mobilityType,
      pickupLocation: state.pickupAddress,
      dropoffLocation: state.dropoffAddress,
      pickupLat: state.pickupLat,
      pickupLng: state.pickupLng,
      dropoffLat: state.dropoffLat,
      dropoffLng: state.dropoffLng,
      date: state.date,
      time: state.time,
      notes: state.notes
    });

    window.location.hash = '#/user/requests';
  }

  _getCostEstimate() {
    var state = this.state;
    if (!state.pickupLat || !state.dropoffLat) return null;
    var distance = haversineUtil.haversine(
      state.pickupLat, state.pickupLng,
      state.dropoffLat, state.dropoffLng
    );
    var cost = costUtil.calculateCost(distance);
    return { distance: distance, cost: cost };
  }

  render() {
    var estimate = this._getCostEstimate();
    var errors = this.state.errors;

    return React.createElement('div', { className: 'page-container' },
      React.createElement(PageHeader, { title: 'Request a Ride' }),
      React.createElement(NavTabs, {
        tabs: TABS,
        activeTab: 'new',
        ariaLabel: 'User navigation'
      }),
      React.createElement('main', null,
        React.createElement('form', { onSubmit: this._onSubmit, 'aria-label': 'New trip request' },
          React.createElement(MobilitySelector, {
            value: this.state.mobilityType,
            onChange: this._onMobilityChange
          }),

          React.createElement('div', { className: 'form-group' },
            React.createElement('label', { className: 'form-label' }, 'Pickup Location'),
            React.createElement('button', {
              type: 'button',
              className: 'location-select-btn' + (errors.pickupLocation ? ' location-select-btn--error' : '') +
                (this.state.pickupAddress ? ' location-select-btn--filled' : ''),
              onClick: this._openPickupPicker,
              'aria-label': 'Select pickup location on map'
            },
              this.state.pickupAddress
                ? React.createElement('span', { className: 'location-select-btn__text' }, this.state.pickupAddress)
                : React.createElement('span', { className: 'location-select-btn__placeholder' }, 'Tap to select on map')
            ),
            errors.pickupLocation ? React.createElement('span', {
              className: 'form-error',
              role: 'alert'
            }, 'Pickup location is required') : null
          ),

          React.createElement('div', { className: 'form-group' },
            React.createElement('label', { className: 'form-label' }, 'Dropoff Location'),
            React.createElement('button', {
              type: 'button',
              className: 'location-select-btn' + (errors.dropoffLocation ? ' location-select-btn--error' : '') +
                (this.state.dropoffAddress ? ' location-select-btn--filled' : ''),
              onClick: this._openDropoffPicker,
              'aria-label': 'Select dropoff location on map'
            },
              this.state.dropoffAddress
                ? React.createElement('span', { className: 'location-select-btn__text' }, this.state.dropoffAddress)
                : React.createElement('span', { className: 'location-select-btn__placeholder' }, 'Tap to select on map')
            ),
            errors.dropoffLocation ? React.createElement('span', {
              className: 'form-error',
              role: 'alert'
            }, 'Dropoff location is required') : null
          ),

          React.createElement('div', { className: 'form-row' },
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { className: 'form-label', htmlFor: 'date' }, 'Date'),
              React.createElement('div', { className: 'form-date-wrapper' },
                React.createElement('input', {
                  id: 'date',
                  className: 'form-input form-input--hidden-date' + (errors.date ? ' form-input--error' : ''),
                  type: 'date',
                  name: 'date',
                  value: this.state.date,
                  onChange: this._onInputChange,
                  'aria-required': 'true',
                  'aria-invalid': errors.date ? 'true' : 'false'
                }),
                React.createElement('span', { className: 'form-date-display' },
                  formatDateDisplay(this.state.date) || 'Select date'
                )
              ),
              errors.date ? React.createElement('span', {
                className: 'form-error',
                role: 'alert'
              }, 'Date is required') : null
            ),
            React.createElement('div', { className: 'form-group' },
              React.createElement('label', { className: 'form-label', htmlFor: 'time' }, 'Time'),
              React.createElement('select', {
                id: 'time',
                className: 'form-input' + (errors.time ? ' form-input--error' : ''),
                name: 'time',
                value: this.state.time,
                onChange: this._onInputChange,
                'aria-required': 'true',
                'aria-invalid': errors.time ? 'true' : 'false'
              },
                TIME_OPTIONS.map(function (opt) {
                  return React.createElement('option', { key: opt.value, value: opt.value }, opt.label);
                })
              ),
              errors.time ? React.createElement('span', {
                className: 'form-error',
                role: 'alert'
              }, 'Time is required') : null
            )
          ),

          React.createElement('div', { className: 'form-group' },
            React.createElement('label', { className: 'form-label', htmlFor: 'notes' }, 'Notes'),
            React.createElement('textarea', {
              id: 'notes',
              className: 'form-textarea',
              name: 'notes',
              value: this.state.notes,
              onChange: this._onInputChange,
              placeholder: 'Any special requirements or instructions (optional)',
              rows: 3
            })
          ),

          React.createElement(CostEstimate, {
            visible: estimate !== null,
            cost: estimate ? estimate.cost : 0,
            distance: estimate ? estimate.distance : 0
          }),

          React.createElement('button', {
            type: 'submit',
            className: 'btn btn--primary'
          }, 'Submit Request')
        )
      ),

      React.createElement(LocationPicker, {
        visible: this.state.showPickupPicker,
        title: 'Select Pickup Location',
        initialLat: this.state.pickupLat,
        initialLng: this.state.pickupLng,
        onConfirm: this._onPickupConfirm,
        onCancel: this._onPickerCancel
      }),

      React.createElement(LocationPicker, {
        visible: this.state.showDropoffPicker,
        title: 'Select Dropoff Location',
        initialLat: this.state.dropoffLat,
        initialLng: this.state.dropoffLng,
        onConfirm: this._onDropoffConfirm,
        onCancel: this._onPickerCancel
      })
    );
  }
}

module.exports = UserNewRequest;

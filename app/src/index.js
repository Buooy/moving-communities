var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Redirect = require('react-router').Redirect;
var hashHistory = require('react-router').hashHistory;

require('./styles/global.css');

var Landing = require('./pages/Landing');
var UserNewRequest = require('./pages/UserNewRequest');
var UserRequestList = require('./pages/UserRequestList');
var DriverAvailable = require('./pages/DriverAvailable');
var DriverTrips = require('./pages/DriverTrips');

function updateTheme() {
  var hash = window.location.hash || '';
  if (hash.indexOf('#/user') === 0) {
    document.body.className = 'theme-user';
  } else if (hash.indexOf('#/driver') === 0) {
    document.body.className = 'theme-driver';
  } else {
    document.body.className = 'theme-neutral';
  }
}

hashHistory.listen(updateTheme);
updateTheme();

ReactDOM.render(
  React.createElement(Router, { history: hashHistory },
    React.createElement(Route, { path: '/', component: Landing }),
    React.createElement(Route, { path: '/user/new', component: UserNewRequest }),
    React.createElement(Route, { path: '/user/requests', component: UserRequestList }),
    React.createElement(Route, { path: '/driver/available', component: DriverAvailable }),
    React.createElement(Route, { path: '/driver/trips', component: DriverTrips }),
    React.createElement(Redirect, { from: '/user', to: '/user/new' }),
    React.createElement(Redirect, { from: '/driver', to: '/driver/available' }),
    React.createElement(Redirect, { from: '*', to: '/' })
  ),
  document.getElementById('root')
);

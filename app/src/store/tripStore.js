var uuid = require('../utils/uuid');
var cost = require('../utils/cost');
var haversineUtil = require('../utils/haversine');
var profileStore = require('./profileStore');

var STORAGE_KEY = 'moving_communities_trips';

var trips = loadFromStorage();
var listeners = [];

function loadFromStorage() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    // localStorage unavailable or corrupt data
  }
  return [];
}

function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  } catch (e) {
    // localStorage full or unavailable
  }
}

// Listen for storage changes from other tabs
if (typeof window !== 'undefined') {
  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY) {
      trips = loadFromStorage();
      notify();
    }
  });
}

function getTrips() {
  return trips.slice();
}

function subscribe(listener) {
  listeners.push(listener);
  return function unsubscribe() {
    listeners = listeners.filter(function (l) { return l !== listener; });
  };
}

function notify() {
  listeners.forEach(function (listener) {
    listener(getTrips());
  });
}

function createTrip(data) {
  var distanceKm;
  if (data.pickupLat && data.dropoffLat) {
    distanceKm = haversineUtil.haversine(
      data.pickupLat, data.pickupLng,
      data.dropoffLat, data.dropoffLng
    );
  } else {
    distanceKm = cost.getMockedDistance(data.pickupLocation, data.dropoffLocation);
  }
  var estimatedCost = cost.calculateCost(distanceKm);

  var trip = {
    id: uuid.generateUUID(),
    mobilityType: data.mobilityType,
    pickupLocation: data.pickupLocation,
    dropoffLocation: data.dropoffLocation,
    pickupLat: data.pickupLat || null,
    pickupLng: data.pickupLng || null,
    dropoffLat: data.dropoffLat || null,
    dropoffLng: data.dropoffLng || null,
    date: data.date,
    time: data.time,
    notes: data.notes || '',
    estimatedCost: estimatedCost,
    distanceKm: distanceKm,
    status: 'pending',
    userId: profileStore.CURRENT_USER_ID,
    driverId: null,
    createdAt: new Date().toISOString()
  };

  trips = [trip].concat(trips);
  saveToStorage();
  notify();
  return trip;
}

function acceptTrip(id) {
  trips = trips.map(function (trip) {
    if (trip.id === id && trip.status === 'pending') {
      return Object.assign({}, trip, { status: 'accepted', driverId: 'driver-1' });
    }
    return trip;
  });
  saveToStorage();
  notify();
}

function completeTrip(id) {
  trips = trips.map(function (trip) {
    if (trip.id === id && trip.status === 'accepted') {
      return Object.assign({}, trip, { status: 'completed' });
    }
    return trip;
  });
  saveToStorage();
  notify();
}

module.exports = {
  getTrips: getTrips,
  subscribe: subscribe,
  createTrip: createTrip,
  acceptTrip: acceptTrip,
  completeTrip: completeTrip
};

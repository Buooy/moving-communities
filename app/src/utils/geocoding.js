var lastRequestTime = 0;
var pendingTimeout = null;

function reverseGeocode(lat, lng, callback) {
  if (pendingTimeout) {
    clearTimeout(pendingTimeout);
    pendingTimeout = null;
  }

  var now = Date.now();
  var timeSinceLast = now - lastRequestTime;
  var delay = timeSinceLast < 1100 ? 1100 - timeSinceLast : 0;

  pendingTimeout = setTimeout(function () {
    pendingTimeout = null;
    lastRequestTime = Date.now();

    var url = 'https://nominatim.openstreetmap.org/reverse?format=json' +
      '&lat=' + lat + '&lon=' + lng +
      '&zoom=18&addressdetails=1';

    var xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.setRequestHeader('Accept-Language', 'en');
    xhr.onload = function () {
      if (xhr.status === 200) {
        try {
          var data = JSON.parse(xhr.responseText);
          var address = data.display_name || 'Unknown location';
          callback(null, address);
        } catch (e) {
          callback(null, 'Location selected');
        }
      } else {
        callback(null, 'Location selected');
      }
    };
    xhr.onerror = function () {
      callback(null, 'Location selected');
    };
    xhr.send();
  }, delay);
}

function forwardGeocode(query, callback) {
  if (pendingTimeout) {
    clearTimeout(pendingTimeout);
    pendingTimeout = null;
  }

  var now = Date.now();
  var timeSinceLast = now - lastRequestTime;
  var delay = timeSinceLast < 1100 ? 1100 - timeSinceLast : 0;

  pendingTimeout = setTimeout(function () {
    pendingTimeout = null;
    lastRequestTime = Date.now();

    var url = 'https://nominatim.openstreetmap.org/search?format=json' +
      '&q=' + encodeURIComponent(query) +
      '&limit=5&addressdetails=1';

    var xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.setRequestHeader('Accept-Language', 'en');
    xhr.onload = function () {
      if (xhr.status === 200) {
        try {
          var data = JSON.parse(xhr.responseText);
          var results = data.map(function (item) {
            return {
              lat: parseFloat(item.lat),
              lng: parseFloat(item.lon),
              displayName: item.display_name
            };
          });
          callback(null, results);
        } catch (e) {
          callback(e, []);
        }
      } else {
        callback(new Error('Search failed'), []);
      }
    };
    xhr.onerror = function () {
      callback(new Error('Network error'), []);
    };
    xhr.send();
  }, delay);
}

function cancelPending() {
  if (pendingTimeout) {
    clearTimeout(pendingTimeout);
    pendingTimeout = null;
  }
}

module.exports = {
  reverseGeocode: reverseGeocode,
  forwardGeocode: forwardGeocode,
  cancelPending: cancelPending
};

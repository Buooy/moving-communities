function hashCode(str) {
  var hash = 0;
  for (var i = 0; i < str.length; i++) {
    var char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

function getMockedDistance(pickup, dropoff) {
  return hashCode(pickup + dropoff) % 18 + 2;
}

function calculateCost(distanceKm) {
  return 3.50 + distanceKm * 0.50;
}

module.exports = {
  hashCode: hashCode,
  getMockedDistance: getMockedDistance,
  calculateCost: calculateCost
};

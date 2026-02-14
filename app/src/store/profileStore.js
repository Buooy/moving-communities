var PROFILES = {
  'user-1': {
    id: 'user-1',
    name: 'Sarah Chen',
    role: 'user',
    avatarUrl: 'https://ui-avatars.com/api/?name=Sarah+Chen&background=random&color=fff&size=128'
  },
  'driver-1': {
    id: 'driver-1',
    name: 'Marcus Johnson',
    role: 'driver',
    avatarUrl: 'https://ui-avatars.com/api/?name=Marcus+Johnson&background=random&color=fff&size=128'
  }
};

var CURRENT_USER_ID = 'user-1';
var CURRENT_DRIVER_ID = 'driver-1';

function getProfile(id) {
  return PROFILES[id] || null;
}

function getCurrentUser() {
  return PROFILES[CURRENT_USER_ID];
}

function getCurrentDriver() {
  return PROFILES[CURRENT_DRIVER_ID];
}

module.exports = {
  getProfile: getProfile,
  getCurrentUser: getCurrentUser,
  getCurrentDriver: getCurrentDriver,
  CURRENT_USER_ID: CURRENT_USER_ID,
  CURRENT_DRIVER_ID: CURRENT_DRIVER_ID
};

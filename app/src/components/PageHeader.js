var React = require('react');
var profileStore = require('../store/profileStore');

class PageHeader extends React.Component {
  constructor(props) {
    super(props);
    this._handleBack = this._handleBack.bind(this);
  }

  _handleBack() {
    window.location.hash = '#/';
  }

  render() {
    var title = this.props.title || 'Moving Communities';
    var profile = null;

    var hash = window.location.hash || '';
    if (hash.indexOf('#/user') === 0) {
      profile = profileStore.getCurrentUser();
    } else if (hash.indexOf('#/driver') === 0) {
      profile = profileStore.getCurrentDriver();
    }

    var avatarEl = null;
    if (profile) {
      avatarEl = React.createElement('img', {
        className: 'page-header__avatar',
        src: profile.avatarUrl,
        alt: profile.name,
        width: 32,
        height: 32
      });
    } else {
      avatarEl = React.createElement('span', { className: 'page-header__spacer' });
    }

    return React.createElement('header', { className: 'page-header' },
      React.createElement('button', {
        className: 'page-header__back',
        onClick: this._handleBack,
        'aria-label': 'Go back to home'
      }, '\u2190'),
      React.createElement('span', { className: 'page-header__title' }, title),
      avatarEl
    );
  }
}

module.exports = PageHeader;

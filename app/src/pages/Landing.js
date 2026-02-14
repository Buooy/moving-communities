var React = require('react');

class Landing extends React.Component {
  render() {
    return React.createElement('div', { className: 'landing-page' },
      React.createElement('div', { className: 'landing-page__hero' },
        React.createElement('div', { className: 'landing-page__icon' }, '\uD83D\uDE97'),
        React.createElement('h1', { className: 'landing-page__title' }, 'Moving Communities'),
        React.createElement('p', { className: 'landing-page__subtitle' },
          'Community transport for Marine Parade residents'
        )
      ),
      React.createElement('div', { className: 'landing-page__actions' },
        React.createElement('a', {
          href: '#/user/new',
          className: 'landing-btn landing-btn--user',
          role: 'button'
        },
          React.createElement('span', { className: 'landing-btn__icon' }, '\uD83D\uDE4B'),
          React.createElement('span', { className: 'landing-btn__content' },
            React.createElement('span', { className: 'landing-btn__label' }, 'I need a ride'),
            React.createElement('span', { className: 'landing-btn__desc' }, 'Request community transport')
          )
        ),
        React.createElement('a', {
          href: '#/driver/available',
          className: 'landing-btn landing-btn--driver',
          role: 'button'
        },
          React.createElement('span', { className: 'landing-btn__icon' }, '\uD83D\uDE99'),
          React.createElement('span', { className: 'landing-btn__content' },
            React.createElement('span', { className: 'landing-btn__label' }, 'I can drive'),
            React.createElement('span', { className: 'landing-btn__desc' }, 'Volunteer as a driver')
          )
        )
      )
    );
  }
}

module.exports = Landing;

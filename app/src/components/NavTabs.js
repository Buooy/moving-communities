var React = require('react');

class NavTabs extends React.Component {
  render() {
    var tabs = this.props.tabs;
    var activeTab = this.props.activeTab;

    return React.createElement('nav', {
      className: 'nav-tabs',
      role: 'tablist',
      'aria-label': this.props.ariaLabel || 'Navigation'
    },
      tabs.map(function (tab) {
        var isActive = tab.key === activeTab;
        var className = 'nav-tabs__btn' + (isActive ? ' nav-tabs__btn--active' : '');
        return React.createElement('a', {
          key: tab.key,
          href: tab.href,
          className: className,
          role: 'tab',
          'aria-selected': isActive ? 'true' : 'false'
        }, tab.label);
      })
    );
  }
}

module.exports = NavTabs;

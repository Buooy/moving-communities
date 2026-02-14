var React = require('react');

class CostEstimate extends React.Component {
  render() {
    var cost = this.props.cost;
    var distance = this.props.distance;
    var visible = this.props.visible;

    if (!visible) {
      return null;
    }

    return React.createElement('div', { className: 'cost-estimate', 'aria-live': 'polite' },
      React.createElement('div', null,
        React.createElement('div', { className: 'cost-estimate__label' }, 'Estimated Cost'),
        React.createElement('div', { className: 'cost-estimate__value' }, '$' + cost.toFixed(2))
      ),
      React.createElement('div', { className: 'cost-estimate__distance' }, distance + ' km')
    );
  }
}

module.exports = CostEstimate;

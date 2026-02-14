var React = require('react');

var TYPES = [
  { key: 'ambulant', label: 'Ambulant' },
  { key: 'walking-assisted', label: 'Assisted' },
  { key: 'wheelchair', label: 'Wheelchair' }
];

class MobilitySelector extends React.Component {
  constructor(props) {
    super(props);
    this._handleSelect = this._handleSelect.bind(this);
  }

  _handleSelect(type) {
    if (this.props.onChange) {
      this.props.onChange(type);
    }
  }

  render() {
    var self = this;
    var selected = this.props.value;

    return React.createElement('div', { className: 'form-group' },
      React.createElement('label', { className: 'form-label' }, 'Mobility Type'),
      React.createElement('div', { className: 'mobility-selector', role: 'radiogroup', 'aria-label': 'Select mobility type' },
        TYPES.map(function (type) {
          var isActive = type.key === selected;
          var className = 'mobility-selector__btn' + (isActive ? ' mobility-selector__btn--active' : '');
          return React.createElement('button', {
            key: type.key,
            type: 'button',
            className: className,
            role: 'radio',
            'aria-checked': isActive ? 'true' : 'false',
            onClick: function () { self._handleSelect(type.key); }
          }, type.label);
        })
      )
    );
  }
}

module.exports = MobilitySelector;

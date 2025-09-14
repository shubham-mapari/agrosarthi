import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PriceAlerts = ({ alerts, onCreateAlert, onDeleteAlert, onToggleAlert }) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAlert, setNewAlert] = useState({
    commodity: '',
    condition: 'above',
    targetPrice: '',
    alertType: 'price'
  });

  const commodityOptions = [
    { value: 'wheat', label: 'Wheat' },
    { value: 'rice', label: 'Rice' },
    { value: 'maize', label: 'Maize' },
    { value: 'sugarcane', label: 'Sugarcane' },
    { value: 'cotton', label: 'Cotton' },
    { value: 'soybean', label: 'Soybean' }
  ];

  const conditionOptions = [
    { value: 'above', label: 'Above' },
    { value: 'below', label: 'Below' },
    { value: 'equals', label: 'Equals' }
  ];

  const alertTypeOptions = [
    { value: 'price', label: 'Price Alert' },
    { value: 'volume', label: 'Volume Alert' },
    { value: 'trend', label: 'Trend Alert' }
  ];

  const handleCreateAlert = () => {
    if (newAlert?.commodity && newAlert?.targetPrice) {
      onCreateAlert({
        ...newAlert,
        id: Date.now(),
        targetPrice: parseFloat(newAlert?.targetPrice),
        isActive: true,
        createdAt: new Date()
      });
      setNewAlert({
        commodity: '',
        condition: 'above',
        targetPrice: '',
        alertType: 'price'
      });
      setShowCreateForm(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price);
  };

  const getAlertIcon = (alertType) => {
    switch (alertType) {
      case 'price': return 'DollarSign';
      case 'volume': return 'BarChart3';
      case 'trend': return 'TrendingUp';
      default: return 'Bell';
    }
  };

  const getConditionText = (condition) => {
    switch (condition) {
      case 'above': return 'rises above';
      case 'below': return 'falls below';
      case 'equals': return 'equals';
      default: return condition;
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-organic">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-semibold text-card-foreground">
              Price Alerts
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Get notified when prices meet your conditions
            </p>
          </div>
          
          <Button
            variant="default"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            iconSize={16}
            onClick={() => setShowCreateForm(!showCreateForm)}
          >
            Create Alert
          </Button>
        </div>
      </div>
      {/* Create Alert Form */}
      {showCreateForm && (
        <div className="p-6 border-b border-border bg-muted/20">
          <h3 className="font-semibold text-card-foreground mb-4">Create New Alert</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Select
              label="Commodity"
              options={commodityOptions}
              value={newAlert?.commodity}
              onChange={(value) => setNewAlert({ ...newAlert, commodity: value })}
              placeholder="Select commodity"
              required
            />
            
            <Select
              label="Alert Type"
              options={alertTypeOptions}
              value={newAlert?.alertType}
              onChange={(value) => setNewAlert({ ...newAlert, alertType: value })}
            />
            
            <Select
              label="Condition"
              options={conditionOptions}
              value={newAlert?.condition}
              onChange={(value) => setNewAlert({ ...newAlert, condition: value })}
            />
            
            <Input
              label="Target Price (₹)"
              type="number"
              placeholder="Enter target price"
              value={newAlert?.targetPrice}
              onChange={(e) => setNewAlert({ ...newAlert, targetPrice: e?.target?.value })}
              required
            />
          </div>
          
          <div className="flex items-center justify-end space-x-2 mt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCreateForm(false)}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleCreateAlert}
              disabled={!newAlert?.commodity || !newAlert?.targetPrice}
            >
              Create Alert
            </Button>
          </div>
        </div>
      )}
      {/* Alerts List */}
      <div className="divide-y divide-border">
        {alerts?.length > 0 ? (
          alerts?.map((alert) => (
            <div key={alert?.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    alert?.isActive ? 'bg-primary/10' : 'bg-muted'
                  }`}>
                    <Icon 
                      name={getAlertIcon(alert?.alertType)} 
                      size={20} 
                      className={alert?.isActive ? 'text-primary' : 'text-muted-foreground'} 
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-card-foreground capitalize">
                        {alert?.commodity}
                      </h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        alert?.isActive 
                          ? 'bg-success/10 text-success' :'bg-muted text-muted-foreground'
                      }`}>
                        {alert?.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">
                      Alert when price {getConditionText(alert?.condition)} {formatPrice(alert?.targetPrice)}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Icon name="Calendar" size={12} />
                        <span>
                          Created {new Date(alert.createdAt)?.toLocaleDateString('en-IN')}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Tag" size={12} />
                        <span className="capitalize">{alert?.alertType} Alert</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName={alert?.isActive ? 'Pause' : 'Play'}
                    iconSize={14}
                    onClick={() => onToggleAlert(alert?.id)}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Trash2"
                    iconSize={14}
                    onClick={() => onDeleteAlert(alert?.id)}
                    className="text-error hover:text-error"
                  />
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center">
            <Icon name="Bell" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-card-foreground mb-2">No Price Alerts</h3>
            <p className="text-muted-foreground mb-4">
              Create your first price alert to get notified when market conditions change
            </p>
            <Button
              variant="outline"
              size="sm"
              iconName="Plus"
              iconPosition="left"
              iconSize={16}
              onClick={() => setShowCreateForm(true)}
            >
              Create Your First Alert
            </Button>
          </div>
        )}
      </div>
      {/* Alert Statistics */}
      {alerts?.length > 0 && (
        <div className="p-6 border-t border-border bg-muted/20">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-card-foreground">
                {alerts?.length}
              </p>
              <p className="text-sm text-muted-foreground">Total Alerts</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-success">
                {alerts?.filter(alert => alert?.isActive)?.length}
              </p>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-muted-foreground">
                {alerts?.filter(alert => !alert?.isActive)?.length}
              </p>
              <p className="text-sm text-muted-foreground">Inactive</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PriceAlerts;
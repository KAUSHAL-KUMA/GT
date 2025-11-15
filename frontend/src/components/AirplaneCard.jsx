import React from 'react';

const AirplaneCard = ({ airplane, onEdit, onDelete }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return '#10b981'; // green
      case 'maintenance':
        return '#f59e0b'; // amber
      case 'retired':
        return '#6b7280'; // gray
      case 'inactive':
        return '#ef4444'; // red
      default:
        return '#6b7280';
    }
  };

  return (
    <div className="airplane-card">
      <div className="airplane-card-header">
        <h3>{airplane.model}</h3>
        <span 
          className="status-badge" 
          style={{ backgroundColor: getStatusColor(airplane.status) }}
        >
          {airplane.status}
        </span>
      </div>
      <div className="airplane-card-body">
        <div className="airplane-info-row">
          <span className="info-label">Manufacturer:</span>
          <span className="info-value">{airplane.manufacturer}</span>
        </div>
        <div className="airplane-info-row">
          <span className="info-label">Registration:</span>
          <span className="info-value">{airplane.registrationNumber}</span>
        </div>
        <div className="airplane-info-row">
          <span className="info-label">Capacity:</span>
          <span className="info-value">{airplane.capacity} passengers</span>
        </div>
        <div className="airplane-info-row">
          <span className="info-label">Year:</span>
          <span className="info-value">{airplane.yearOfManufacture}</span>
        </div>
        {airplane.currentLocation && (
          <div className="airplane-info-row">
            <span className="info-label">Location:</span>
            <span className="info-value">{airplane.currentLocation}</span>
          </div>
        )}
        <div className="airplane-info-row">
          <span className="info-label">Flight Hours:</span>
          <span className="info-value">{airplane.totalFlightHours || 0} hrs</span>
        </div>
      </div>
      <div className="airplane-card-actions">
        <button className="btn-edit" onClick={() => onEdit(airplane)}>
          Edit
        </button>
        <button className="btn-delete" onClick={() => onDelete(airplane._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default AirplaneCard;


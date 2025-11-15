import React from 'react';
import AirplaneCard from './AirplaneCard';

const AirplaneList = ({ airplanes, onEdit, onDelete, filterStatus, onFilterChange }) => {
  if (!airplanes || airplanes.length === 0) {
    return (
      <div className="empty-state">
        <p>No airplanes found. Click "Add New Airplane" to get started!</p>
      </div>
    );
  }

  return (
    <div className="airplane-list-container">
      <div className="filter-section">
        <label htmlFor="statusFilter">Filter by Status:</label>
        <select
          id="statusFilter"
          value={filterStatus}
          onChange={(e) => onFilterChange(e.target.value)}
          className="status-filter"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="maintenance">Maintenance</option>
          <option value="inactive">Inactive</option>
          <option value="retired">Retired</option>
        </select>
        <span className="airplane-count">{airplanes.length} airplane{airplanes.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="airplane-grid">
        {airplanes.map((airplane) => (
          <AirplaneCard
            key={airplane._id}
            airplane={airplane}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default AirplaneList;


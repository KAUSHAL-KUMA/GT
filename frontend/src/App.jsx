import { useState, useEffect } from 'react';
import './App.css';
import AirplaneList from './components/AirplaneList';
import AirplaneForm from './components/AirplaneForm';
import {
  getAllAirplanes,
  createAirplane,
  updateAirplane,
  deleteAirplane,
  getAirplanesByStatus
} from './services/airplaneService';

function App() {
  const [airplanes, setAirplanes] = useState([]);
  const [filteredAirplanes, setFilteredAirplanes] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingAirplane, setEditingAirplane] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Fetch airplanes on component mount
  useEffect(() => {
    fetchAirplanes();
  }, []);

  // Filter airplanes when filterStatus or airplanes change
  useEffect(() => {
    if (filterStatus === 'all') {
      setFilteredAirplanes(airplanes);
    } else {
      const filtered = airplanes.filter(airplane => airplane.status === filterStatus);
      setFilteredAirplanes(filtered);
    }
  }, [filterStatus, airplanes]);

  const fetchAirplanes = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAllAirplanes();
      setAirplanes(response.data || []);
    } catch (err) {
      console.error('Error fetching airplanes:', err);
      setError('Failed to load airplanes. Please check if the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAirplane = async (airplaneData) => {
    try {
      const response = await createAirplane(airplaneData);
      setAirplanes(prev => [...prev, response.data]);
      setShowForm(false);
      setSuccessMessage('Airplane created successfully!');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error('Error creating airplane:', err);
      throw err;
    }
  };

  const handleUpdateAirplane = async (airplaneData) => {
    try {
      const response = await updateAirplane(editingAirplane._id, airplaneData);
      setAirplanes(prev =>
        prev.map(airplane =>
          airplane._id === editingAirplane._id ? response.data : airplane
        )
      );
      setShowForm(false);
      setEditingAirplane(null);
      setSuccessMessage('Airplane updated successfully!');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error('Error updating airplane:', err);
      throw err;
    }
  };

  const handleDeleteAirplane = async (id) => {
    if (!window.confirm('Are you sure you want to delete this airplane?')) {
      return;
    }

    try {
      await deleteAirplane(id);
      setAirplanes(prev => prev.filter(airplane => airplane._id !== id));
      setSuccessMessage('Airplane deleted successfully!');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      console.error('Error deleting airplane:', err);
      setError('Failed to delete airplane. Please try again.');
      setTimeout(() => setError(null), 3000);
    }
  };

  const handleEdit = (airplane) => {
    setEditingAirplane(airplane);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingAirplane(null);
  };

  const handleSubmit = async (airplaneData) => {
    if (editingAirplane) {
      await handleUpdateAirplane(airplaneData);
    } else {
      await handleCreateAirplane(airplaneData);
    }
  };

  const handleFilterChange = (status) => {
    setFilterStatus(status);
  };

  if (loading) {
    return (
      <div className="app-container">
        <div className="loading">Loading airplanes...</div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>✈️ Airplane Management System</h1>
        <p>Manage your fleet of airplanes</p>
      </header>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {successMessage && (
        <div className="alert alert-success">
          {successMessage}
        </div>
      )}

      <main className="app-main">
        {!showForm ? (
          <>
            <div className="action-bar">
              <button
                className="btn-primary"
                onClick={() => setShowForm(true)}
              >
                + Add New Airplane
              </button>
            </div>
            <AirplaneList
              airplanes={filteredAirplanes}
              onEdit={handleEdit}
              onDelete={handleDeleteAirplane}
              filterStatus={filterStatus}
              onFilterChange={handleFilterChange}
            />
          </>
        ) : (
          <AirplaneForm
            airplane={editingAirplane}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        )}
      </main>
    </div>
  );
}

export default App;

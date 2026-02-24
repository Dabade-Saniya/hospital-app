import { useState, useEffect } from 'react'
import { patientAPI } from '../api'
import PatientForm from './PatientForm'
import './Patients.css'

export default function Patients() {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await patientAPI.getAll()
      setPatients(response.data)
    } catch (err) {
      setError('Failed to fetch patients: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this patient?')) return
    try {
      await patientAPI.delete(id)
      fetchPatients()
    } catch (err) {
      setError('Failed to delete patient: ' + err.message)
    }
  }

  const handleFormClose = () => {
    setShowForm(false)
    setEditingId(null)
    fetchPatients()
  }

  return (
    <div className="patients-container">
      <h2>Patients</h2>
      {error && <div className="error-message">{error}</div>}
      
      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Add Patient'}
      </button>

      {showForm && (
        <PatientForm
          patientId={editingId}
          onClose={handleFormClose}
        />
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Disease</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.disease}</td>
                <td>
                  <button onClick={() => { setEditingId(p.id); setShowForm(true); }}>Edit</button>
                  <button onClick={() => handleDelete(p.id)} style={{ marginLeft: '0.5rem' }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

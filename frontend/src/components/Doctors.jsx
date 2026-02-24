import { useState, useEffect } from 'react'
import { doctorAPI } from '../api'
import DoctorForm from './DoctorForm'
import './Doctors.css'

export default function Doctors() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    fetchDoctors()
  }, [])

  const fetchDoctors = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await doctorAPI.getAll()
      setDoctors(response.data)
    } catch (err) {
      setError('Failed to fetch doctors: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this doctor?')) return
    try {
      await doctorAPI.delete(id)
      fetchDoctors()
    } catch (err) {
      setError('Failed to delete doctor: ' + err.message)
    }
  }

  const handleFormClose = () => {
    setShowForm(false)
    setEditingId(null)
    fetchDoctors()
  }

  return (
    <div className="doctors-container">
      <h2>Doctors</h2>
      {error && <div className="error-message">{error}</div>}
      
      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Add Doctor'}
      </button>

      {showForm && (
        <DoctorForm
          doctorId={editingId}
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
              <th>Specialization</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((d) => (
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.name}</td>
                <td>{d.specialization}</td>
                <td>
                  <button onClick={() => { setEditingId(d.id); setShowForm(true); }}>Edit</button>
                  <button onClick={() => handleDelete(d.id)} style={{ marginLeft: '0.5rem' }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

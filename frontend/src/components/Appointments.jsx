import { useState, useEffect } from 'react'
import { appointmentAPI, patientAPI, doctorAPI } from '../api'
import AppointmentForm from './AppointmentForm'
import './Appointments.css'

export default function Appointments() {
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    setError(null)
    try {
      const [apptRes, patRes, docRes] = await Promise.all([
        appointmentAPI.getAll(),
        patientAPI.getAll(),
        doctorAPI.getAll()
      ])
      setAppointments(apptRes.data)
      setPatients(patRes.data)
      setDoctors(docRes.data)
    } catch (err) {
      setError('Failed to fetch data: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this appointment?')) return
    try {
      await appointmentAPI.delete(id)
      fetchData()
    } catch (err) {
      setError('Failed to delete appointment: ' + err.message)
    }
  }

  const handleFormClose = () => {
    setShowForm(false)
    setEditingId(null)
    fetchData()
  }

  const getPatientName = (patientId) => {
    const patient = patients.find(p => p.id === patientId)
    return patient ? patient.name : 'Unknown'
  }

  const getDoctorName = (doctorId) => {
    const doctor = doctors.find(d => d.id === doctorId)
    return doctor ? doctor.name : 'Unknown'
  }

  return (
    <div className="appointments-container">
      <h2>Appointments</h2>
      {error && <div className="error-message">{error}</div>}
      
      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Add Appointment'}
      </button>

      {showForm && (
        <AppointmentForm
          appointmentId={editingId}
          patients={patients}
          doctors={doctors}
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
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{getPatientName(a.patient?.id)}</td>
                <td>{getDoctorName(a.doctor?.id)}</td>
                <td>{a.appointmentDate}</td>
                <td>
                  <button onClick={() => { setEditingId(a.id); setShowForm(true); }}>Edit</button>
                  <button onClick={() => handleDelete(a.id)} style={{ marginLeft: '0.5rem' }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

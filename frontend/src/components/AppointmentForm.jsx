import { useState, useEffect } from 'react'
import { appointmentAPI } from '../api'

export default function AppointmentForm({ appointmentId, patients, doctors, onClose }) {
  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    appointmentDate: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (appointmentId) {
      fetchAppointment()
    }
  }, [appointmentId])

  const fetchAppointment = async () => {
    try {
      const response = await appointmentAPI.getById(appointmentId)
      setFormData({
        patientId: response.data.patient?.id || '',
        doctorId: response.data.doctor?.id || '',
        appointmentDate: response.data.appointmentDate || ''
      })
    } catch (err) {
      setError('Failed to fetch appointment: ' + err.message)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'patientId' || name === 'doctorId' ? parseInt(value) || '' : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const payload = {
        patient: { id: formData.patientId },
        doctor: { id: formData.doctorId },
        appointmentDate: formData.appointmentDate
      }

      if (appointmentId) {
        await appointmentAPI.update(appointmentId, payload)
      } else {
        await appointmentAPI.create(payload)
      }
      onClose()
    } catch (err) {
      setError('Failed to save appointment: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      {error && <div style={styles.error}>{error}</div>}
      
      <div className="form-group">
        <label>Patient</label>
        <select
          name="patientId"
          value={formData.patientId}
          onChange={handleChange}
          required
          style={styles.select}
        >
          <option value="">Select a patient</option>
          {patients.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Doctor</label>
        <select
          name="doctorId"
          value={formData.doctorId}
          onChange={handleChange}
          required
          style={styles.select}
        >
          <option value="">Select a doctor</option>
          {doctors.map(d => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Appointment Date</label>
        <input
          type="date"
          name="appointmentDate"
          value={formData.appointmentDate}
          onChange={handleChange}
          required
        />
      </div>

      <div style={styles.actions}>
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : appointmentId ? 'Update Appointment' : 'Create Appointment'}
        </button>
        <button type="button" onClick={onClose} style={styles.cancelBtn}>
          Cancel
        </button>
      </div>
    </form>
  )
}

const styles = {
  form: {
    marginTop: '1rem',
    padding: '1.5rem',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    backgroundColor: 'var(--background-secondary)',
    boxShadow: 'var(--shadow)',
  },
  error: {
    color: 'var(--danger-color)',
    marginBottom: '1rem',
    padding: '0.875rem',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid var(--danger-color)',
    borderRadius: '6px',
  },
  select: {
    padding: '0.5rem',
    marginTop: '0.5rem',
    borderRadius: '4px',
    backgroundColor: 'var(--background-primary)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-color)',
  },
  actions: {
    display: 'flex',
    gap: '0.75rem',
    marginTop: '1.5rem',
  },
  cancelBtn: {
    backgroundColor: 'var(--background-tertiary)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-color)',
  },
}

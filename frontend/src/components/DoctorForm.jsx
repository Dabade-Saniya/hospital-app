import { useState, useEffect } from 'react'
import { doctorAPI } from '../api'

export default function DoctorForm({ doctorId, onClose }) {
  const [formData, setFormData] = useState({ name: '', specialization: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (doctorId) {
      fetchDoctor()
    }
  }, [doctorId])

  const fetchDoctor = async () => {
    try {
      const response = await doctorAPI.getById(doctorId)
      setFormData(response.data)
    } catch (err) {
      setError('Failed to fetch doctor: ' + err.message)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (doctorId) {
        await doctorAPI.update(doctorId, formData)
      } else {
        await doctorAPI.create(formData)
      }
      onClose()
    } catch (err) {
      setError('Failed to save doctor: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      {error && <div style={styles.error}>{error}</div>}
      
      <div className="form-group">
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter doctor name"
          required
        />
      </div>

      <div className="form-group">
        <label>Specialization</label>
        <input
          type="text"
          name="specialization"
          value={formData.specialization}
          onChange={handleChange}
          placeholder="Enter specialization"
          required
        />
      </div>

      <div style={styles.actions}>
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : doctorId ? 'Update Doctor' : 'Create Doctor'}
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

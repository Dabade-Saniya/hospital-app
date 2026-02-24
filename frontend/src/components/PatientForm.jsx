import { useState, useEffect } from 'react'
import { patientAPI } from '../api'

export default function PatientForm({ patientId, onClose }) {
  const [formData, setFormData] = useState({ name: '', age: '', disease: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (patientId) {
      fetchPatient()
    }
  }, [patientId])

  const fetchPatient = async () => {
    try {
      const response = await patientAPI.getById(patientId)
      setFormData(response.data)
    } catch (err) {
      setError('Failed to fetch patient: ' + err.message)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' ? parseInt(value) || '' : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (patientId) {
        await patientAPI.update(patientId, formData)
      } else {
        await patientAPI.create(formData)
      }
      onClose()
    } catch (err) {
      setError('Failed to save patient: ' + err.message)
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
          placeholder="Enter patient name"
          required
        />
      </div>

      <div className="form-group">
        <label>Age</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          placeholder="Enter age"
          required
        />
      </div>

      <div className="form-group">
        <label>Disease</label>
        <input
          type="text"
          name="disease"
          value={formData.disease}
          onChange={handleChange}
          placeholder="Enter disease"
          required
        />
      </div>

      <div style={styles.actions}>
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : patientId ? 'Update Patient' : 'Create Patient'}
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

import { useState } from 'react'
import Patients from './components/Patients'
import Doctors from './components/Doctors'
import Appointments from './components/Appointments'
import './App.css'

export default function App() {
  const [activeTab, setActiveTab] = useState('patients')

  return (
    <div className="app">
      <header className="app-header">
        <h1>Hospital Management System</h1>
      </header>

      <nav className="app-nav">
        <button
          className={activeTab === 'patients' ? 'active' : ''}
          onClick={() => setActiveTab('patients')}
        >
          Patients
        </button>
        <button
          className={activeTab === 'doctors' ? 'active' : ''}
          onClick={() => setActiveTab('doctors')}
        >
          Doctors
        </button>
        <button
          className={activeTab === 'appointments' ? 'active' : ''}
          onClick={() => setActiveTab('appointments')}
        >
          Appointments
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'patients' && <Patients />}
        {activeTab === 'doctors' && <Doctors />}
        {activeTab === 'appointments' && <Appointments />}
      </main>
    </div>
  )
}

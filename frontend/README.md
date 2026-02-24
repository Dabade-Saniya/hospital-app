# Hospital Management System – React Frontend Setup

## Overview
A complete React frontend for the Hospital Management System with Vite, built for managing patients, doctors, and appointments.

## Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Patients.jsx
│   │   ├── PatientForm.jsx
│   │   ├── Doctors.jsx
│   │   ├── DoctorForm.jsx
│   │   ├── Appointments.jsx
│   │   └── AppointmentForm.jsx
│   ├── App.jsx         # Main app component with tab navigation
│   ├── App.css         # App styling
│   ├── api.js          # API client (axios)
│   ├── index.css       # Global styles
│   └── main.jsx        # React entry point
├── index.html          # HTML entry
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration with API proxy
└── .gitignore
```

## Installation & Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

3. **Build for production:**
   ```bash
   npm run build
   ```
   Output goes to the `dist/` folder.

## Features

### Tab-Based Navigation
- **Patients Tab**: View, create, update, and delete patients
- **Doctors Tab**: Manage doctors and their specializations
- **Appointments Tab**: Schedule and manage appointments linking patients and doctors

### Components

- **Patients.jsx**: List all patients with CRUD buttons
- **PatientForm.jsx**: Form to add/edit patient details (name, age, disease)
- **Doctors.jsx**: List all doctors with CRUD buttons
- **DoctorForm.jsx**: Form to add/edit doctor details (name, specialization)
- **Appointments.jsx**: List appointments with patient/doctor names
- **AppointmentForm.jsx**: Form to schedule appointments with dropdowns for patient/doctor selection and date picker

### API Integration

All API calls go through `api.js` using axios:
- Proxied to `http://localhost:8080` (configured in `vite.config.js`)
- Methods for each resource: `getAll()`, `getById()`, `create()`, `update()`, `delete()`

## Running with Backend

1. **Start the Spring Boot backend** on port 8080
   ```bash
   cd ..
   ./mvnw spring-boot:run
   ```

2. **In a separate terminal, start the React frontend** on port 5173
   ```bash
   cd frontend
   npm run dev
   ```

3. **Open browser** to `http://localhost:5173` and interact with the application

## Environment Variables

If needed, create a `.env` file:
```
VITE_API_URL=http://localhost:8080
```

Then update `api.js` to use `import.meta.env.VITE_API_URL`.

## Technologies Used

- **React 18** – UI framework
- **Vite** – Fast build tool
- **Axios** – HTTP client
- **CSS** – Styling (dark theme by default)

## Notes

- The Vite proxy in `vite.config.js` forwards `/api` requests to the backend
- Forms include input validation and error handling
- Delete operations require confirmation
- Responsive design for mobile and desktop screens

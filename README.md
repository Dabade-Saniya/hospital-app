# Hospital Management System

A full-stack web application for managing hospital operations including patients, doctors, and appointments.

## Project Structure

```
hospital/
├── src/                          # Spring Boot backend
│   ├── main/java/com/hospital/hospital/
│   │   ├── HospitalApplication.java
│   │   ├── entity/               # JPA entities
│   │   │   ├── Appointment.java
│   │   │   ├── Doctor.java
│   │   │   └── Patient.java
│   │   ├── repository/           # Spring Data JPA repositories
│   │   │   ├── AppointmentRepository.java
│   │   │   ├── DoctorRepository.java
│   │   │   └── PatientRepository.java
│   │   ├── services/             # Business logic
│   │   │   ├── AppointmentService.java
│   │   │   ├── DoctorService.java
│   │   │   └── PatientService.java
│   │   └── controller/           # REST endpoints
│   │       ├── AppointmentController.java
│   │       ├── DoctorController.java
│   │       └── PatientController.java
│   ├── test/
│   │   └── java/...              # JUnit tests with H2 in-memory DB
│   └── resources/
│       ├── application.properties
│       └── (test) application.properties
├── frontend/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Patients.jsx
│   │   │   ├── Doctors.jsx
│   │   │   ├── Appointments.jsx
│   │   │   └── Forms for each
│   │   ├── App.jsx
│   │   ├── api.js                # Axios API client
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
├── pom.xml                       # Maven dependencies
└── README.md
```

## Backend Setup (Spring Boot)

### Prerequisites
- Java 21+
- Maven 3.6+
- MySQL 5.7+ (or use H2 for testing)

### Configuration
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://127.0.0.1:3306/hospital?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=your_password
```

### Run Backend
```bash
# From project root
./mvnw spring-boot:run
```
Backend runs on `http://localhost:8080`

### API Endpoints

**Patients:**
- `GET /patients` – List all patients
- `GET /patients/{id}` – Get patient by ID
- `POST /patients` – Create patient
- `PUT /patients/{id}` – Update patient
- `DELETE /patients/{id}` – Delete patient

**Doctors:**
- `GET /doctors` – List all doctors
- `GET /doctors/{id}` – Get doctor by ID
- `POST /doctors` – Create doctor
- `PUT /doctors/{id}` – Update doctor
- `DELETE /doctors/{id}` – Delete doctor

**Appointments:**
- `GET /appointments` – List all appointments
- `GET /appointments/{id}` – Get appointment by ID
- `POST /appointments` – Create appointment
- `PUT /appointments/{id}` – Update appointment
- `DELETE /appointments/{id}` – Delete appointment

## Frontend Setup (React)

### Prerequisites
- Node.js 16+ and npm

### Install & Run
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

### Build for Production
```bash
npm run build
```
Output: `dist/` folder

## Features

### Patients Management
- View list of all patients
- Add new patient (name, age, disease)
- Edit patient details
- Delete patient

### Doctors Management
- View list of all doctors
- Add new doctor (name, specialization)
- Edit doctor information
- Delete doctor

### Appointments Management
- View all scheduled appointments
- Book appointment (select patient, doctor, date)
- Edit appointment details
- Cancel appointment

## Technologies

### Backend
- **Spring Boot 4.1.0** (snapshot)
- **Spring Data JPA** for database ORM
- **Hibernate 7.2**
- **MySQL 8 Dialect**
- **H2 Database** (for testing)
- **Lombok** (reduce boilerplate)
- **JUnit 5 & Mockito** (testing)

### Frontend
- **React 18**
- **Vite** (fast build tool)
- **Axios** (HTTP client)
- **CSS 3** (responsive styling)

## Development Workflow

1. **Start Backend:**
   ```bash
   ./mvnw spring-boot:run
   ```

2. **Start Frontend** (in another terminal):
   ```bash
   cd frontend
   npm run dev
   ```

3. **Open Application:**
   - Navigate to `http://localhost:5173`

4. **Access API Directly:**
   - `http://localhost:8080/patients`
   - Use Postman or curl

## Testing

### Backend Unit Tests
```bash
./mvnw test
```
Tests use H2 in-memory database and don't require MySQL.

## Troubleshooting

### Backend Fails to Start
- Ensure MySQL is running and accessible
- Verify credentials in `application.properties`
- Check if port 8080 is available

### Frontend Cannot Connect to Backend
- Ensure backend is running on port 8080
- Check CORS settings if needed
- Verify proxy configuration in `vite.config.js`

### HibernateDialect Error
- Ensure `spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect` is set
- The old `MySQL5InnoDBDialect` is no longer available in Hibernate 7+

## Future Enhancements
- Authentication & authorization
- Role-based access control (admin/doctor/patient)
- Appointment reminders/notifications
- Patient medical history
- Doctor availability calendar
- Advanced search & filtering
- Dashboard with statistics
- Mobile app (React Native)
- Docker containerization
- CI/CD pipeline

## License
MIT

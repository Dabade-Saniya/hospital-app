@RestController
@RequestMapping("/appointments")
@RequiredArgsConstructor
public class AppointmentController {
    private final AppointmentService appointmentService;

    @GetMapping
    public List<Appointment> list() {
        return appointmentService.getAllAppointments();
    }

    @PostMapping
    public ResponseEntity<Appointment> create(@RequestBody Appointment appt) {
        Appointment saved = appointmentService.saveAppointment(appt);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Appointment> get(@PathVariable Long id) {
        Optional<Appointment> a = appointmentService.getAppointment(id);
        return a.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Appointment> update(@PathVariable Long id, @RequestBody Appointment payload) {
        Optional<Appointment> existing = appointmentService.getAppointment(id);
        if (existing.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        Appointment appt = existing.get();
        appt.setAppointmentDate(payload.getAppointmentDate());
        appt.setDoctor(payload.getDoctor());
        appt.setPatient(payload.getPatient());
        Appointment saved = appointmentService.saveAppointment(appt);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        Optional<Appointment> existing = appointmentService.getAppointment(id);
        if (existing.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        appointmentService.deleteAppointment(id);
        return ResponseEntity.noContent().build();
    }
}

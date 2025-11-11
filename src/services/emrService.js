// src/services/emrService.js

export function getUserBloodPressure(userId) {
  return "120/80 mmHg";
}

export function getUserVitals(userId) {
  return {
    heartRate: 76,
    temperature: "36.8°C",
    weight: "70kg",
  };
}

export function getDoctorAvailability(date) {
  return [
    { name: "Dr. Aisha Bello", specialty: "Cardiologist", time: "10:00 AM - 2:00 PM" },
    { name: "Dr. John Okoro", specialty: "Pediatrician", time: "1:00 PM - 5:00 PM" },
  ];
}

export function bookAppointment(userId, date, reason, doctor) {
  return `Appointment booked with ${doctor} on ${date} for ${reason}.`;
}

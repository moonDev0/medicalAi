// src/helpers/functionRegistry.js
import { getUserVitals, getUserBloodPressure, getDoctorAvailability, bookAppointment } from "../services/emrService.js";

export const functionRegistry = {
  getUserBloodPressure: {
    description: "Fetches the latest blood pressure for the user.",
    examples: ["what's my blood pressure", "check my bp", "show my blood pressure"],
    func: (userId) => `Your blood pressure is ${getUserBloodPressure(userId)}.`,
  },

  getUserVitals: {
    description: "Fetches general health vitals such as heart rate, temperature, and weight.",
    examples: ["show my vitals", "check my vitals", "how am i feeling"],
    func: (userId) => {
      const v = getUserVitals(userId);
      return `Your vitals are: Heart rate ${v.heartRate}, Temp ${v.temperature}, Weight ${v.weight}.`;
    },
  },

  getDoctorAvailability: {
    description: "Shows available doctors and their schedules.",
    examples: ["which doctors are available", "doctor schedule", "available doctors today"],
    func: () => {
      const doctors = getDoctorAvailability(new Date());
      return (
        "Available doctors:\n" +
        doctors.map((d) => `${d.name} (${d.specialty}) - ${d.time}`).join("\n")
      );
    },
  },

  bookAppointment: {
    description: "Books an appointment with a specific doctor.",
    examples: ["book appointment", "schedule doctor", "see doctor"],
    func: (userId, date = "2025-10-08", reason = "Checkup", doctor = "Dr. Aisha Bello") =>
      bookAppointment(userId, date, reason, doctor),
  },
};

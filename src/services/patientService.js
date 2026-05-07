import axios from "axios";

const api = axios.create({
  baseURL: "/",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getAllPatients = async () => {
  const response = await api.get("/api/patients");
  return response.data;
};

export const getPatientByDni = async (dni) => {
  const response = await api.get(`/api/patients/dni/${dni}`);
  return response.data;
};

export const createPatient = async (patient) => {
  const response = await api.post("/api/patients", patient);
  return response.data;
};

export const updatePatientByDni = async (dni, patient) => {
  const response = await api.put(`/api/patients/dni/${dni}`, patient);
  return response.data;
};

export const deletePatientByDni = async (dni) => {
  await api.delete(`/api/patients/dni/${dni}`);
};

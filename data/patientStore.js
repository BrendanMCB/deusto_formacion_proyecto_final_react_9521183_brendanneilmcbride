const patients = require("./patients");

const normalizeDni = (dni) => String(dni).trim().toUpperCase();

const getAllPatients = () => patients;

const getPatientByDni = (dni) => {
  const normalizedDni = normalizeDni(dni);
  return patients.find((item) => item.dni.toUpperCase() === normalizedDni);
};

const getPatientById = (id) => patients.find((item) => item.id === id);

const existsByDni = (dni) => Boolean(getPatientByDni(dni));

const getNextPatientId = () =>
  patients.length > 0 ? Math.max(...patients.map((item) => item.id)) + 1 : 1;

const addPatient = (patientData) => {
  const newPatient = {
    id: getNextPatientId(),
    dni: normalizeDni(patientData.dni),
    firstName: patientData.firstName,
    lastName: patientData.lastName,
    address: patientData.address,
    city: patientData.city,
    postalCode: patientData.postalCode,
    phone: patientData.phone,
  };

  patients.push(newPatient);
  return newPatient;
};

const updatePatientByDni = (dni, updates) => {
  const normalizedDni = normalizeDni(dni);
  const patientIndex = patients.findIndex(
    (item) => item.dni.toUpperCase() === normalizedDni
  );

  if (patientIndex === -1) {
    return null;
  }

  const updatedPatient = {
    ...patients[patientIndex],
    ...updates,
    dni: patients[patientIndex].dni,
  };

  patients[patientIndex] = updatedPatient;
  return updatedPatient;
};

const deletePatientByDni = (dni) => {
  const normalizedDni = normalizeDni(dni);
  const patientIndex = patients.findIndex(
    (item) => item.dni.toUpperCase() === normalizedDni
  );

  if (patientIndex === -1) {
    return false;
  }

  patients.splice(patientIndex, 1);
  return true;
};

module.exports = {
  getAllPatients,
  getPatientByDni,
  getPatientById,
  existsByDni,
  addPatient,
  updatePatientByDni,
  deletePatientByDni,
};

import { useEffect, useState } from "react";
import {
  createPatient,
  deletePatientByDni,
  getAllPatients,
  updatePatientByDni,
} from "../services/patientService";
import PatientTable from "../components/PatientTable";
import CreatePatientForm from "../components/CreatePatientForm";
import UpdatePatientForm from "../components/UpdatePatientForm";

const PatientsPage = () => {
  const [patients, setPatients] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const clearStatus = () => {
    setError("");
    setMessage("");
  };

  const loadPatients = async () => {
    try {
      setError("");
      const data = await getAllPatients();
      setPatients(data);
    } catch (requestError) {
      setError("No se pudo cargar los pacientes.");
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const handleCreate = async (patientData) => {
    try {
      clearStatus();
      await createPatient(patientData);
      setMessage("Paciente creado exitosamente.");
      await loadPatients();
    } catch (requestError) {
      setError("No se pudo crear el paciente. Verifica que el DNI no exista ya.");
    }
  };

  const handleUpdate = async (patientData) => {
    try {
      clearStatus();
      await updatePatientByDni(patientData.dni, {
        firstName: patientData.firstName,
        lastName: patientData.lastName,
        address: patientData.address,
        city: patientData.city,
        postalCode: patientData.postalCode,
        phone: patientData.phone,
      });
      setMessage("Paciente actualizado exitosamente.");
      await loadPatients();
    } catch (requestError) {
      setError("No se pudo actualizar el paciente. Verifica que el DNI exista.");
    }
  };

  const handleDelete = async (dni) => {
    try {
      clearStatus();
      await deletePatientByDni(dni);
      setMessage("Paciente eliminado exitosamente.");
      await loadPatients();
    } catch (requestError) {
      setError("No se pudo eliminar el paciente.");
    }
  };

  return (
    <section>
      <h1>Pacientes</h1>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      <h2>Todos los Pacientes</h2>
      <PatientTable patients={patients} onDelete={handleDelete} />

      <h2>Crear Paciente</h2>
      <CreatePatientForm onSubmit={handleCreate} />

      <h2>Actualizar Paciente</h2>
      <UpdatePatientForm onSubmit={handleUpdate} />
    </section>
  );
};

export default PatientsPage;

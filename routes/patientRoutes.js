const express = require("express");
const {
  addPatient,
  deletePatientByDni,
  existsByDni,
  getAllPatients,
  getPatientByDni,
  getPatientById,
  updatePatientByDni,
} = require("../data/patientStore");

const router = express.Router();
const REQUIRED_FIELDS = [
  "dni",
  "firstName",
  "lastName",
  "address",
  "city",
  "postalCode",
  "phone",
];

const REQUIRED_UPDATE_FIELDS = [
  "firstName",
  "lastName",
  "address",
  "city",
  "postalCode",
  "phone",
];

const hasRequiredFields = (payload, fields) =>
  fields.every((field) => Boolean(payload[field]));

router.get("/", (req, res) => {
  return res.status(200).json(getAllPatients());
});

router.get("/dni/:dni", (req, res) => {
  const patient = getPatientByDni(req.params.dni);

  if (!patient) {
    return res.status(404).json({
      error: "No encontrado",
      message: "Paciente no encontrado",
    });
  }

  return res.status(200).json(patient);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const patient = getPatientById(id);

  if (!patient) {
    return res.status(404).json({
      error: "No encontrado",
      message: "Paciente no encontrado",
    });
  }

  return res.status(200).json(patient);
});

router.post("/", (req, res) => {
  const { dni } = req.body;

  if (!hasRequiredFields(req.body, REQUIRED_FIELDS)) {
    return res.status(400).json({
      error: "Solicitud invalida",
      message:
        "dni, nombre, apellido, direccion, ciudad, codigo postal y telefono son obligatorios",
    });
  }

  if (existsByDni(dni)) {
    return res.status(409).json({
      error: "Conflicto",
      message: "Ya existe un paciente con ese dni",
    });
  }

  const newPatient = addPatient(req.body);

  return res.status(201).json(newPatient);
});

router.put("/dni/:dni", (req, res) => {
  if (!getPatientByDni(req.params.dni)) {
    return res.status(404).json({
      error: "No encontrado",
      message: "Paciente no encontrado",
    });
  }

  if (!hasRequiredFields(req.body, REQUIRED_UPDATE_FIELDS)) {
    return res.status(400).json({
      error: "Solicitud invalida",
      message:
        "nombre, apellido, direccion, ciudad, codigo postal y telefono son obligatorios",
    });
  }

  const updatedPatient = updatePatientByDni(req.params.dni, {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    address: req.body.address,
    city: req.body.city,
    postalCode: req.body.postalCode,
    phone: req.body.phone,
  });

  return res.status(200).json(updatedPatient);
});

router.delete("/dni/:dni", (req, res) => {
  const deleted = deletePatientByDni(req.params.dni);

  if (!deleted) {
    return res.status(404).json({
      error: "No encontrado",
      message: "Paciente no encontrado",
    });
  }

  return res.status(204).send();
});

module.exports = router;

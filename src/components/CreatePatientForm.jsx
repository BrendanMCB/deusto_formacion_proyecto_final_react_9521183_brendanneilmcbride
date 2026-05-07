import { useState } from "react";

const initialForm = {
  dni: "",
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  postalCode: "",
  phone: "",
};

const CreatePatientForm = ({ onSubmit }) => {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(form);
    setForm(initialForm);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        name="dni"
        placeholder="DNI"
        value={form.dni}
        onChange={handleChange}
        required
      />
      <input
        name="firstName"
        placeholder="Nombre"
        value={form.firstName}
        onChange={handleChange}
        required
      />
      <input
        name="lastName"
        placeholder="Apellido"
        value={form.lastName}
        onChange={handleChange}
        required
      />
      <input
        name="address"
        placeholder="Direccion"
        value={form.address}
        onChange={handleChange}
        required
      />
      <input
        name="city"
        placeholder="Ciudad"
        value={form.city}
        onChange={handleChange}
        required
      />
      <input
        name="postalCode"
        placeholder="Codigo postal"
        value={form.postalCode}
        onChange={handleChange}
        required
      />
      <input
        name="phone"
        placeholder="Telefono"
        value={form.phone}
        onChange={handleChange}
        required
      />
      <button type="submit" className="btn btn-primary">
        Crear Paciente
      </button>
    </form>
  );
};

export default CreatePatientForm;

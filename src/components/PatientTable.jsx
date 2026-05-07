const PatientTable = ({ patients, onDelete }) => {
  if (!patients || patients.length === 0) {
    return <p className="empty-message">Ningún paciente encontrado</p>;
  }

  return (
    <div className="table-container">
      <table className="patient-table">
        <thead>
          <tr>
            <th>DNI</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Direccion</th>
            <th>Ciudad</th>
            <th>Codigo postal</th>
            <th>Telefono</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.dni}>
              <td>{patient.dni}</td>
              <td>{patient.firstName}</td>
              <td>{patient.lastName}</td>
              <td>{patient.address}</td>
              <td>{patient.city}</td>
              <td>{patient.postalCode}</td>
              <td>{patient.phone}</td>
              <td>
                <button
                  onClick={() => onDelete(patient.dni)}
                  className="btn btn-danger"
                >
                  Borrar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientTable;

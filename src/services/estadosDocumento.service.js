export const getEstadosDocumento = async () => {
  return [
    { id: "EMITIDO", label: "Emitido" },
    { id: "APROBADO", label: "Aprobado" },
    { id: "ASIGNADO_CHEQUE", label: "Asignación de cheque" },
    { id: "IMPRESO", label: "Impreso" }
  ];
};

export const getCuentasByEmpresa = (empresaId) => {
  const cuentas = [
    { id: 1, empresaId: 1, banco: "Banrural", numero: "123-456-789" },
    { id: 2, empresaId: 1, banco: "BI", numero: "987-654-321" },
    { id: 3, empresaId: 2, banco: "BAC", numero: "456-789-123" }
  ];

  return cuentas.filter(c => c.empresaId === empresaId);
};

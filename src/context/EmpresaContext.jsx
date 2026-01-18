import { createContext, useContext, useState } from "react";

const EmpresaContext = createContext();

export function EmpresaProvider({ children }) {
  const [empresa, setEmpresaState] = useState(() => {
    const stored = sessionStorage.getItem("empresa");
    return stored ? JSON.parse(stored) : null;
  });

  const setEmpresa = (empresa) => {
    setEmpresaState(empresa);
    sessionStorage.setItem("empresa", JSON.stringify(empresa));
  };

  return (
    <EmpresaContext.Provider value={{ empresa, setEmpresa }}>
      {children}
    </EmpresaContext.Provider>
  );
}

export const useEmpresa = () => useContext(EmpresaContext);

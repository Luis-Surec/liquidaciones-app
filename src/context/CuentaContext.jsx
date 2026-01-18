import { createContext, useContext, useEffect, useState } from "react";

const CuentaContext = createContext();

export function CuentaProvider({ children }) {
  const [cuenta, setCuenta] = useState(() => {
    const stored = sessionStorage.getItem("cuenta");
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (cuenta) {
      sessionStorage.setItem("cuenta", JSON.stringify(cuenta));
    }
  }, [cuenta]);

  return (
    <CuentaContext.Provider value={{ cuenta, setCuenta }}>
      {children}
    </CuentaContext.Provider>
  );
}

export function useCuenta() {
  return useContext(CuentaContext);
}

import { createContext, useContext, useEffect, useState } from "react";

const DocumentoContext = createContext();

export function DocumentoProvider({ children }) {
  const [tipoDocumento, setTipoDocumento] = useState(() => {
    const stored = sessionStorage.getItem("tipoDocumento");
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (tipoDocumento) {
      sessionStorage.setItem("tipoDocumento", JSON.stringify(tipoDocumento));
    }
  }, [tipoDocumento]);

  const limpiarDocumento = () => {
    sessionStorage.removeItem("tipoDocumento");
    setTipoDocumento(null);
  };

  return (
    <DocumentoContext.Provider
      value={{
        tipoDocumento,
        setTipoDocumento,
        limpiarDocumento
      }}
    >
      {children}
    </DocumentoContext.Provider>
  );
}

export function useDocumento() {
  return useContext(DocumentoContext);
}

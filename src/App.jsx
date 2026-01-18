import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./auth/Login";
import ProtectedRoute from "./auth/ProtectedRoute";

import SelectEmpresa from "./modules/empresas/SelectEmpresa";
import SelectCuenta from "./modules/cuentas/SelectCuenta";
import DocumentoLayout from "./modules/documentos/DocumentoLayout";

function App() {
  return (
    <Routes>
      {/* LOGIN */}
      <Route path="/login" element={<Login />} />

      {/* RUTA RAÍZ → EMPRESA */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <SelectEmpresa />
          </ProtectedRoute>
        }
      />

      {/* CUENTAS BANCARIAS */}
      <Route
        path="/cuentas"
        element={
          <ProtectedRoute>
            <SelectCuenta />
          </ProtectedRoute>
        }
      />

      {/* CUALQUIER OTRA RUTA */}
<Route
  path="/documento/nuevo"
  element={
    <ProtectedRoute>
      <DocumentoLayout />
    </ProtectedRoute>
  }
/>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;

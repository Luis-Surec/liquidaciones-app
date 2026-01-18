import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEmpresas } from "../../services/empresas.service";
import { useEmpresa } from "../../context/EmpresaContext";
import "./selectEmpresa.css";

export default function SelectEmpresa() {
  const [empresas, setEmpresas] = useState([]);
  const [empresaId, setEmpresaId] = useState("");
  const navigate = useNavigate();
  const { setEmpresa } = useEmpresa();

  useEffect(() => {
    setEmpresas(getEmpresas());
  }, []);

  const handleContinuar = () => {
    if (!empresaId) {
      alert("Seleccione una empresa");
      return;
    }

    const empresaSeleccionada = empresas.find(
      (e) => e.id === Number(empresaId)
    );

    setEmpresa(empresaSeleccionada);
    navigate("/cuentas");
  };

  return (
    <div className="select-empresa-container">
      <div className="select-empresa-card">
        <h2>Seleccionar Empresa</h2>

        <select
          className="empresa-select"
          value={empresaId}
          onChange={(e) => setEmpresaId(e.target.value)}
        >
          <option value="">-- Seleccione una empresa --</option>
          {empresas.map((empresa) => (
            <option key={empresa.id} value={empresa.id}>
              {empresa.nombre} - {empresa.nit}
            </option>
          ))}
        </select>

        <button className="btn-continuar" onClick={handleContinuar}>
          Continuar
        </button>
      </div>
    </div>
  );
}

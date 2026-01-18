import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCuentasByEmpresa } from "../../services/cuentas.service";
import { useEmpresa } from "../../context/EmpresaContext";
import { useCuenta } from "../../context/CuentaContext";
import "./selectCuenta.css";

export default function SelectCuenta() {
  const { empresa } = useEmpresa();
  const { setCuenta } = useCuenta();
  const [cuentas, setCuentas] = useState([]);
  const [cuentaId, setCuentaId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!empresa) {
      navigate("/empresas");
      return;
    }
    setCuentas(getCuentasByEmpresa(empresa.id));
  }, [empresa, navigate]);

  const handleContinuar = () => {
    if (!cuentaId) {
      alert("Seleccione una cuenta bancaria");
      return;
    }

    const cuentaSeleccionada = cuentas.find(
      (c) => c.id === Number(cuentaId)
    );

    setCuenta(cuentaSeleccionada);
    navigate("/dashboard");
  };

  return (
    <div className="select-cuenta-container">
      <div className="select-cuenta-card">
        <h2>Cuenta Bancaria</h2>
        <p><strong>Empresa:</strong> {empresa?.nombre}</p>

        <select
          className="cuenta-select"
          value={cuentaId}
          onChange={(e) => setCuentaId(e.target.value)}
        >
          <option value="">-- Seleccione cuenta --</option>
          {cuentas.map((c) => (
            <option key={c.id} value={c.id}>
              {c.banco} - {c.numero}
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

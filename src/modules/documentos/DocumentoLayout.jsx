import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useDocumento } from "../../context/DocumentoContext";
import { useEmpresa } from "../../context/EmpresaContext";
import { getEstadosDocumento } from "../../services/estadosDocumento.service";
import "./documentoLayout.css";

export default function DocumentoLayout() {
  const { tipoDocumento } = useDocumento();
  const { empresa } = useEmpresa();

  const [fecha, setFecha] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [estado] = useState("EMITIDO");
  const [estados, setEstados] = useState([]);

  // ✅ Carga simulada de estados del documento
  useEffect(() => {
    const cargarEstados = async () => {
      const data = await getEstadosDocumento();
      setEstados(data);
    };

    cargarEstados();
  }, []);

  // 🔒 Protección: si no hay tipo de documento seleccionado
  if (!tipoDocumento) {
    return <Navigate to="/documentos/tipo" />;
  }

  return (
    <div className="documento-layout">
      <header className="doc-header">
        <h2>{tipoDocumento.label}</h2>
        <span className="empresa">
          Empresa: <strong>{empresa?.nombre}</strong>
        </span>
      </header>

      <section className="doc-info">
        <div>
          <label>Fecha del documento</label>
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          />
        </div>

        <div>
          <label>Estado</label>
          <select value={estado} disabled>
            {estados.map((e) => (
              <option key={e.id} value={e.id}>
                {e.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      <hr />

      {/* FORMULARIO SEGÚN TIPO DE DOCUMENTO */}
      <section className="doc-body">
        {tipoDocumento.id === "SOLICITUD_CHEQUE" && (
          <h3>Formulario Solicitud de Cheque (siguiente paso)</h3>
        )}

        {tipoDocumento.id === "SOLICITUD_CHEQUE_VIATICOS" && (
          <h3>Formulario Solicitud de Cheque de Viáticos (siguiente paso)</h3>
        )}

        {tipoDocumento.id === "LIQUIDACION_CHEQUE" && (
          <h3>Formulario Liquidación de Cheque (siguiente paso)</h3>
        )}
      </section>
    </div>
  );
}

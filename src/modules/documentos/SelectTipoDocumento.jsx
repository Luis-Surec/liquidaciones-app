import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTiposDocumento } from "../../services/documentos.service";
import { useDocumento } from "../../context/DocumentoContext";
import "./selectTipoDocumento.css";

export default function SelectTipoDocumento() {
  const [tipos, setTipos] = useState([]);
  const [selected, setSelected] = useState("");
  const { setTipoDocumento } = useDocumento();
  const navigate = useNavigate();

  useEffect(() => {
    setTipos(getTiposDocumento());
  }, []);

  const handleContinuar = () => {
    if (!selected) return alert("Seleccione un tipo de documento");

    const doc = tipos.find(d => d.id === selected);
    setTipoDocumento(doc);
    navigate("/documento/nuevo");
  };

  return (
    <div className="tipo-doc-container">
      <h2>Seleccione el tipo de documento</h2>

      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
      >
        <option value="">-- Seleccione --</option>
        {tipos.map(doc => (
          <option key={doc.id} value={doc.id}>
            {doc.label}
          </option>
        ))}
      </select>

      <button onClick={handleContinuar}>
        Continuar
      </button>
    </div>
  );
}

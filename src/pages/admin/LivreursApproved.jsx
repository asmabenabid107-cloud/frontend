import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/client.js";

export default function LivreursApproved() {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  async function load() {
    setMsg("");
    setLoading(true);
    try {
      const res = await api.get("/admin/couriers/approved");
      setItems(res.data || []);
    } catch (err) {
      const status = err?.response?.status;
      const detail = err?.response?.data?.detail;
      if (status === 401) setMsg("Session expirée. Reconnecte-toi en admin.");
      else if (status === 403) setMsg("Accès refusé: tu n'es pas admin.");
      else setMsg(detail || err?.message || "Erreur chargement des livreurs approuvés.");
    } finally {
      setLoading(false);
    }
  }

  async function remove(id) {
    if (!confirm("Supprimer ce livreur ?")) return;
    setMsg("");
    try {
      await api.delete(`/admin/couriers/${id}`);
      await load();
    } catch (err) {
      setMsg(err?.response?.data?.detail || err?.message || "Erreur suppression.");
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div style={{ padding: 18 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 12,
          flexWrap: "wrap",
          padding: 14,
          borderRadius: 18,
          border: "1px solid rgba(255,255,255,.10)",
          background:
            "radial-gradient(900px 280px at 85% -30%, rgba(44,203,118,.20), transparent 60%), rgba(255,255,255,.04)",
        }}
      >
        <div>
          <div style={{ fontSize: 20, fontWeight: 950, letterSpacing: 0.2 }}>
            Livreurs approuvés
          </div>
          <div style={{ opacity: 0.78, fontSize: 13, marginTop: 4 }}>
            Comptes actifs et approuvés.
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            onClick={() => navigate("/admin/livreurs")}
            type="button"
            style={{
              borderRadius: 14,
              padding: "10px 14px",
              fontWeight: 900,
              border: "1px solid rgba(255,255,255,.14)",
              background: "rgba(255,255,255,.06)",
              color: "white",
              cursor: "pointer",
            }}
          >
            ← Retour demandes
          </button>

          <button
            onClick={load}
            disabled={loading}
            type="button"
            style={{
              borderRadius: 14,
              padding: "10px 14px",
              fontWeight: 900,
              border: "1px solid rgba(255,255,255,.14)",
              background: "rgba(255,255,255,.06)",
              color: "white",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Chargement..." : "Rafraîchir"}
          </button>
        </div>
      </div>

      {msg && (
        <div
          style={{
            marginTop: 12,
            padding: 12,
            borderRadius: 16,
            border: "1px solid rgba(255,92,119,.35)",
            background: "rgba(255,92,119,.08)",
          }}
        >
          <div style={{ fontWeight: 800 }}>{msg}</div>
        </div>
      )}

      <div style={{ marginTop: 14 }}>
        {loading ? (
          <div style={{ opacity: 0.85 }}>Chargement...</div>
        ) : items.length === 0 ? (
          <div
            style={{
              padding: 16,
              borderRadius: 18,
              border: "1px solid rgba(255,255,255,.10)",
              background: "rgba(255,255,255,.04)",
              opacity: 0.9,
            }}
          >
            Aucun livreur approuvé.
          </div>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            {items.map((u) => (
              <div
                key={u.id}
                style={{
                  borderRadius: 18,
                  border: "1px solid rgba(255,255,255,.10)",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,.06), rgba(0,0,0,.18))",
                  padding: 14,
                  boxShadow: "0 18px 50px rgba(0,0,0,.35)",
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: 14,
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontWeight: 950, fontSize: 16 }}>{u.name}</div>
                  <div style={{ opacity: 0.85, fontSize: 13, marginTop: 6 }}>{u.email}</div>
                  <div style={{ opacity: 0.85, fontSize: 13 }}>{u.phone}</div>
                </div>

                <button
                  onClick={() => remove(u.id)}
                  style={{
                    borderRadius: 14,
                    border: "1px solid rgba(255,95,95,.35)",
                    background: "rgba(255,95,95,.12)",
                    color: "white",
                    padding: "10px 14px",
                    fontWeight: 950,
                    cursor: "pointer",
                    minWidth: 120,
                  }}
                >
                  Supprimer
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
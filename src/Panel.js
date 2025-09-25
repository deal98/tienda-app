import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Panel() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [editingName, setEditingName] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // Instancia de axios con token
  const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api",
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  // FUNCIONES CRUD
  const getItems = async () => api.get("/items");
  const createItem = async (data) => api.post("/items", data);
  const updateItem = async (id, data) => api.put(`/items/${id}`, data);
  const deleteItem = async (id) => api.delete(`/items/${id}`);
  const logout = async () => {
    try {
      await api.post("/logout");
      localStorage.removeItem("token");
      navigate("/login");
    } catch (error) {
      console.error("Error cerrando sesión:", error.response?.data || error.message);
    }
  };

  // Cargar items al montar el componente
  useEffect(() => {
    loadItems();
    // eslint-disable-next-line
  }, []);

  const loadItems = async () => {
    if (!token) return;
    try {
      const res = await getItems();
      setItems(res.data);
    } catch (error) {
      console.error("Error cargando items:", error.response?.data || error.message);
    }
  };

  // Agregar item
  const handleAdd = async () => {
    if (!newItem.trim()) return;
    try {
      await createItem({ name: newItem });
      setNewItem("");
      loadItems();
    } catch (error) {
      console.error("Error creando item:", error.response?.data || error.message);
    }
  };

  // Editar item
  const startEditing = (item) => {
    setEditingItem(item.id);
    setEditingName(item.name);
  };

  const handleUpdate = async (id) => {
    if (!editingName.trim()) return;
    try {
      await updateItem(id, { name: editingName });
      setEditingItem(null);
      setEditingName("");
      loadItems();
    } catch (error) {
      console.error("Error actualizando item:", error.response?.data || error.message);
    }
  };

  // Eliminar item
  const handleDelete = async (id) => {
    try {
      await deleteItem(id);
      loadItems();
    } catch (error) {
      console.error("Error eliminando item:", error.response?.data || error.message);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px", boxShadow: "0 0 15px rgba(0,0,0,0.1)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Panel de Items</h2>
        <button onClick={logout} style={{ padding: "8px 12px", background: "#f44336", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          Cerrar Sesión
        </button>
      </div>

      <div style={{ margin: "20px 0", display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Nuevo item"
          style={{ flex: 1, padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <button
          onClick={handleAdd}
          style={{ padding: "8px 12px", background: "#4CAF50", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}
        >
          Agregar
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item) => (
          <li key={item.id} style={{ marginBottom: "10px", padding: "10px", border: "1px solid #eee", borderRadius: "5px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            {editingItem === item.id ? (
              <>
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  style={{ flex: 1, padding: "6px", borderRadius: "5px", border: "1px solid #ccc", marginRight: "10px" }}
                />
                <button onClick={() => handleUpdate(item.id)} style={{ padding: "6px 10px", background: "#2196F3", color: "#fff", border: "none", borderRadius: "5px", marginRight: "5px", cursor: "pointer" }}>Guardar</button>
                <button onClick={() => setEditingItem(null)} style={{ padding: "6px 10px", background: "#9E9E9E", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>Cancelar</button>
              </>
            ) : (
              <>
                <span>{item.name}</span>
                <div>
                  <button onClick={() => startEditing(item)} style={{ padding: "6px 10px", background: "#FF9800", color: "#fff", border: "none", borderRadius: "5px", marginRight: "5px", cursor: "pointer" }}>Editar</button>
                  <button onClick={() => handleDelete(item.id)} style={{ padding: "6px 10px", background: "#f44336", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>Eliminar</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Panel;

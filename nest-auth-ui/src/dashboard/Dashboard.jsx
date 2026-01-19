import { useContext, useEffect, useState, useMemo } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { getUserItems, createItem } from "../api/itemsService";

export default function Dashboard() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔄 Fetch items (MongoDB list, NOT Elasticsearch)
  const fetchItems = async () => {
    try {
      const res = await getUserItems();
      setItems(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate("/login");
      } else {
        setError("Failed to load items");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // ➕ Create item
  const handleCreate = async () => {
    if (!newItem.trim()) return;

    setError("");

    try {
      await createItem(newItem.trim());
      setNewItem("");
      fetchItems();
    } catch (err) {
      if (err.response?.status === 409) {
        setError("Item already exists");
      } else {
        setError("Failed to create item");
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // 🔍 FRONTEND FILTER (IMPORTANT)
  const filteredItems = useMemo(() => {
    if (!search.trim()) return items;

    return items.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [items, search]);

  return (
    <>
      <h1>Dashboard</h1>
      <button onClick={handleLogout}>Logout</button>

      <hr />

      <h2>Create Item</h2>

      <input
        placeholder="New item title"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />

      <button onClick={handleCreate}>Add</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <hr />

      <h2>Your Items</h2>

      {/* 🔍 Search input */}
      <input
        placeholder="Search items..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading...</p>}
      {!loading && filteredItems.length === 0 && (
        <p>No matching items</p>
      )}

      <ul>
        {filteredItems.map((item) => (
          <li key={item._id}>
            {item.completed ? "✅" : "⬜"} {item.title}
          </li>
        ))}
      </ul>
    </>
  );
}

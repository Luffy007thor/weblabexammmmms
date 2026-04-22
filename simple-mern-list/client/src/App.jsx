import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/items";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  async function loadItems() {
    try {
      setItems(await fetch(API_URL).then((res) => res.json()));
      setMessage("");
    } catch (error) {
      setMessage("Could not load items.");
    }
  }

  async function addItem(event) {
    event.preventDefault();
    if (!name.trim()) return setMessage("Please type an item first.");

    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
      });
      setName("");
      await loadItems();
    } catch (error) {
      setMessage("Could not add item.");
    }
  }

  async function deleteItem(id) {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      await loadItems();
    } catch (error) {
      setMessage("Could not delete item.");
    }
  }

  useEffect(() => void loadItems(), []);

  return (
    <main className="app">
      <section className="panel">
        <h1>Simple MERN List</h1>

        <form onSubmit={addItem} className="form">
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter a list item"
          />
          <button type="submit">Add</button>
        </form>

        {message && <p className="message">{message}</p>}

        <ul className="list">
          {items.map((item) => (
            <li key={item._id}>
              <span>{item.name}</span>
              <button type="button" onClick={() => deleteItem(item._id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>

        {items.length === 0 && <p className="empty">No items yet.</p>}
      </section>
    </main>
  );
}

export default App;

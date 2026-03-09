import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [name, setName] = useState("");
  const [data, setData] = useState([]);

  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  const handleAdd = () => {
    if (!name.trim()) return;
    setData([...data, name]);
    setName("");
  };

  const handleDelete = (index) => {
    const newData = data.filter((_, i) => i !== index);
    setData(newData);

    if (editIndex === index) {
      setEditIndex(null);
      setEditValue("");
    }
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditValue(data[index]);
  };

  const handleUpdate = () => {
    const updated = [...data];
    updated[editIndex] = editValue;
    setData(updated);

    setEditIndex(null);
    setEditValue("");
  };

  return (
    <div className="container">

      <h2>CRUD Form</h2>

      <div className="inputRow">
        <input
          type="text"
          placeholder="Enter name here..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button className="saveBtn" onClick={handleAdd}>
          Save
        </button>
      </div>

      <div className="tableBox">

        <div className="tableHeader">
          <span>Name</span>
          <span>Actions</span>
        </div>

        {data.map((item, index) => (
          <div key={index} className="tableRow">

            <span className="name">{item}</span>

            <span className="actions">
              <button
                className="editBtn"
                onClick={() => handleEdit(index)}
              >
                Edit
              </button>

              <button
                className="deleteBtn"
                onClick={() => handleDelete(index)}
              >
                Delete
              </button>
            </span>

          </div>
        ))}
      </div>

      {editIndex !== null && (
        <div className="editSection">

          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
          />

          <button className="updateBtn" onClick={handleUpdate}>
            Update
          </button>

        </div>
      )}

    </div>
  );
}
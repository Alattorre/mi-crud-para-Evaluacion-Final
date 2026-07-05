import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import List from './components/List';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null);

  // Cargar datos desde LocalStorage
  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem('items')) || [];
    setItems(storedItems);
  }, []);

  // Guardar en LocalStorage cuando cambian los items
  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items));
  }, [items]);

  //Buscador
  const [search, setSearch] = useState("");

  const filteredItems = items.filter((item) =>
    item.value.toLowerCase().includes(search.toLowerCase())
  );

  // Crear o actualizar item
  const addOrUpdateItem = (value) => {
    if (itemToEdit) {
      setItems(
        items.map((item) =>
          item.id === itemToEdit.id ? { ...item, value } : item
        )
      );
      setItemToEdit(null);
    } else {
      setItems([...items, { id: Date.now(), value, completed: false }]);
    }
  };

  // Eliminar item
  const deleteItem = (id) => {
    const confirmar = window.confirm(
      "¿Está seguro de eliminar este elemento?"
    );

    if (confirmar) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  //Funcion de completar
  const toggleCompleted = (id) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  // Editar item
  const editItem = (item) => {
    setItemToEdit(item);
  };

  // Borrar todos
  const deleteAll = () => {
    const confirmar = window.confirm(
      "¿Está seguro de eliminar todos los elementos?"
    );

    if (confirmar) {
      setItems([]);
    }
  };

  return (
    <div className="App">
      <h1 className="titulo">CRUD con LocalStorage</h1>

      <Form
        addOrUpdateItem={addOrUpdateItem}
        itemToEdit={itemToEdit}
      />

      <p className="contador">
        Total: {items.length}
      </p>

      <input
        className="input-texto"
        type="text"
        placeholder="Buscar..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button
        className="btn-borrar-todo"
        onClick={deleteAll}
      >
        Borrar todos
      </button>

      <List
        items={filteredItems}
        deleteItem={deleteItem}
        editItem={editItem}
        toggleCompleted={toggleCompleted}
      />
    </div>
  );
  
}

export default App;
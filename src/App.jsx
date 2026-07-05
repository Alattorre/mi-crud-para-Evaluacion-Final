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
      setItems([...items, { id: Date.now(), value }]);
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

  // Editar item
  const editItem = (item) => {
    setItemToEdit(item);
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

      <List
        items={items}
        deleteItem={deleteItem}
        editItem={editItem}
      />
    </div>
  );
  
}

export default App;
import React from 'react';

function Item({ item, deleteItem, editItem, toggleCompleted }) {
  return (
    <li className="item">
      <span className={item.completed ? "completado" : ""}>{item.value}</span>

      <div className="botones">
      <button
        className="btn-completar"
        onClick={() => toggleCompleted(item.id)}
      >
        {item.completed ? "Desmarcar" : "Completar"}
      </button>
      <button
        className="btn-editar"
        onClick={() => editItem(item)}
      >
        Editar
      </button>

      <button
        className="btn-eliminar"
        onClick={() => deleteItem(item.id)}
      >
        Eliminar
      </button>
    </div>
    </li>
  );
}

export default Item;
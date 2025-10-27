import "./App.css";
import { useState } from "react";

const tasks = [
  {
    id: 1,
    title: "Купить продукты на неделю",
    isDone: true,
    addedAt: "1 сентября",
  },
  {
    id: 2,
    title: "Полить цветы",
    isDone: true,
    addedAt: "2 сентября",
  },
  {
    id: 3,
    title: "Сходить на тренировку",
    isDone: false,
    addedAt: "3 сентября",
  },
];

export default function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="App">
      <div className="tasks-container">
        {tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => setSelectedId(task.id)}
            className={`task-card ${task.id === selectedId ? "selected" : ""} ${
              task.isDone ? "completed" : ""
            }`}
          >
            <h3 className="task-title">{task.title}</h3>
            <div className="task-meta">
              <div className="task-status">
                <div></div>
                <h3>Статус:</h3>
                <input
                  type="checkbox"
                  checked={task.isDone}
                  readOnly
                  className="task-checkbox"
                />
                <span className="status-text">
                  {task.isDone ? "Выполнено" : "В процессе"}
                </span>
              </div>

              <div className="task-date">Добавлено: {task.addedAt}</div>
            </div>
          </div>
        ))}
      </div>
      <button className="reset-button" onClick={() => setSelectedId(null)}>
        Сбросить выбор
      </button>
    </div>
  );
}

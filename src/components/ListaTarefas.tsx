
import type { Tarefa } from "../types/Tarefa";

interface ListaTarefasProps {
  tarefas: Tarefa[];
}

export default function ListaTarefas({
  tarefas
}: ListaTarefasProps) {
  return (
    <section className="lista-container">
      <h2>Tarefas cadastradas</h2>

      {tarefas.length === 0 ? (
        <p className="lista-vazia">
          Nenhuma tarefa cadastrada.
        </p>
      ) : (
        <ul
          className="lista-tarefas"
          aria-label="Lista de tarefas"
        >
          {tarefas.map((tarefa) => (
            <li
              key={tarefa.id}
              className="item-tarefa"
            >
              <span className="tarefa-texto">
                {tarefa.texto}
              </span>

              <span
                className={
                  tarefa.concluida
                    ? "status concluida"
                    : "status pendente"
                }
              >
                {tarefa.concluida
                  ? "Concluída"
                  : "Pendente"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

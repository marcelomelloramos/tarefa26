
import {
  render,
  screen
} from "@testing-library/react";

import ListaTarefas from "../components/ListaTarefas";

describe("Componente ListaTarefas", () => {
  test("mostra mensagem quando não há tarefas", () => {
    render(
      <ListaTarefas tarefas={[]} />
    );

    expect(
      screen.getByText("Nenhuma tarefa cadastrada.")
    ).toBeInTheDocument();
  });

  test("renderiza as tarefas recebidas", () => {
    const tarefas = [
      {
        id: 1,
        texto: "Estudar React",
        concluida: false
      },
      {
        id: 2,
        texto: "Estudar Next.js",
        concluida: true
      }
    ];

    render(
      <ListaTarefas tarefas={tarefas} />
    );

    expect(
      screen.getByText("Estudar React")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Estudar Next.js")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Pendente")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Concluída")
    ).toBeInTheDocument();

    expect(
      screen.getAllByRole("listitem")
    ).toHaveLength(2);
  });
});


import {
  render,
  screen,
  fireEvent
} from "@testing-library/react";

import PainelTarefas from "../components/PainelTarefas";

describe("Componente PainelTarefas", () => {
  test("mostra a quantidade inicial", () => {
    render(
      <PainelTarefas
        tarefasIniciais={[
          {
            id: 1,
            texto: "Tarefa inicial",
            concluida: false
          }
        ]}
      />
    );

    expect(
      screen.getByTestId("contador-tarefas")
    ).toHaveTextContent("1 tarefa");

    expect(
      screen.getByText("Tarefa inicial")
    ).toBeInTheDocument();
  });

  test("adiciona uma tarefa e atualiza o contador", () => {
    render(
      <PainelTarefas tarefasIniciais={[]} />
    );

    expect(
      screen.getByTestId("contador-tarefas")
    ).toHaveTextContent("0 tarefas");

    fireEvent.change(
      screen.getByRole("textbox"),
      {
        target: {
          value: "Aprender Testing Library"
        }
      }
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Adicionar tarefa"
      })
    );

    expect(
      screen.getByText("Aprender Testing Library")
    ).toBeInTheDocument();

    expect(
      screen.getByTestId("contador-tarefas")
    ).toHaveTextContent("1 tarefa");

    expect(
      screen.getAllByRole("listitem")
    ).toHaveLength(1);
  });
});

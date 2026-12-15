
import {
  render,
  screen
} from "@testing-library/react";

import HomePage from "../app/page";

describe("Página inicial", () => {
  test("carrega e renderiza as tarefas do servidor", async () => {
    const pagina = await HomePage();

    render(pagina);

    expect(
      screen.getByRole("heading", {
        name: "Gerenciador de Tarefas"
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText("Revisar conceitos de Next.js")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Criar um hook personalizado")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Escrever testes unitários")
    ).toBeInTheDocument();

    expect(
      screen.getByTestId("contador-tarefas")
    ).toHaveTextContent("3 tarefas");
  });
});

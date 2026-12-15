
import {
  render,
  screen,
  fireEvent
} from "@testing-library/react";

import NovaTarefa from "../components/NovaTarefa";

describe("Componente NovaTarefa", () => {
  test("renderiza o campo e o botão", () => {
    const onAdicionar = jest.fn();

    render(
      <NovaTarefa onAdicionar={onAdicionar} />
    );

    expect(
      screen.getByRole("textbox", {
        name: "Nova tarefa"
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Adicionar tarefa"
      })
    ).toBeDisabled();
  });

  test("habilita o botão ao digitar", () => {
    const onAdicionar = jest.fn();

    render(
      <NovaTarefa onAdicionar={onAdicionar} />
    );

    const input = screen.getByRole("textbox");

    fireEvent.change(input, {
      target: {
        value: "Estudar Jest"
      }
    });

    expect(
      screen.getByRole("button", {
        name: "Adicionar tarefa"
      })
    ).toBeEnabled();
  });

  test("envia a tarefa e limpa o campo", () => {
    const onAdicionar = jest.fn();

    render(
      <NovaTarefa onAdicionar={onAdicionar} />
    );

    const input = screen.getByRole("textbox");

    fireEvent.change(input, {
      target: {
        value: "  Estudar testes  "
      }
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Adicionar tarefa"
      })
    );

    expect(onAdicionar).toHaveBeenCalledTimes(1);

    expect(onAdicionar).toHaveBeenCalledWith(
      "Estudar testes"
    );

    expect(input).toHaveValue("");
  });

  test("não aceita uma tarefa vazia", () => {
    const onAdicionar = jest.fn();

    render(
      <NovaTarefa onAdicionar={onAdicionar} />
    );

    const input = screen.getByRole("textbox");

    fireEvent.change(input, {
      target: {
        value: "   "
      }
    });

    expect(
      screen.getByRole("button", {
        name: "Adicionar tarefa"
      })
    ).toBeDisabled();

    fireEvent.submit(
      screen.getByRole("form", {
        name: "Formulário de nova tarefa"
      })
    );

    expect(onAdicionar).not.toHaveBeenCalled();

    expect(
      screen.getByRole("alert")
    ).toHaveTextContent(
      "Digite uma tarefa válida."
    );
  });
});

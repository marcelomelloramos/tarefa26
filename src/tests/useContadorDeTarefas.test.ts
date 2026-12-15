
import {
  renderHook
} from "@testing-library/react";

import { useContadorDeTarefas } from "../hooks/useContadorDeTarefas";
import type { Tarefa } from "../types/Tarefa";

describe("Hook useContadorDeTarefas", () => {
  test("retorna zero para uma lista vazia", () => {
    const { result } = renderHook(() =>
      useContadorDeTarefas([])
    );

    expect(result.current).toBe(0);
  });

  test("retorna a quantidade correta de tarefas", () => {
    const tarefas: Tarefa[] = [
      {
        id: 1,
        texto: "Estudar",
        concluida: false
      },
      {
        id: 2,
        texto: "Programar",
        concluida: true
      }
    ];

    const { result } = renderHook(() =>
      useContadorDeTarefas(tarefas)
    );

    expect(result.current).toBe(2);
  });

  test("atualiza a contagem quando a lista muda", () => {
    const primeira: Tarefa = {
      id: 1,
      texto: "Primeira tarefa",
      concluida: false
    };

    const segunda: Tarefa = {
      id: 2,
      texto: "Segunda tarefa",
      concluida: false
    };

    const { result, rerender } = renderHook(
      ({ tarefas }: { tarefas: Tarefa[] }) =>
        useContadorDeTarefas(tarefas),
      {
        initialProps: {
          tarefas: [] as Tarefa[]
        }
      }
    );

    expect(result.current).toBe(0);

    rerender({
      tarefas: [primeira]
    });

    expect(result.current).toBe(1);

    rerender({
      tarefas: [primeira, segunda]
    });

    expect(result.current).toBe(2);
  });
});

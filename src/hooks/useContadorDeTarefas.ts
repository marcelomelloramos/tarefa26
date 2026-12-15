
"use client";

import { useMemo } from "react";
import type { Tarefa } from "../types/Tarefa";

export function useContadorDeTarefas(
  tarefas: Tarefa[]
): number {
  return useMemo(() => tarefas.length, [tarefas]);
}

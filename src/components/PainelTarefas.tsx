
"use client";

import { useState } from "react";

import NovaTarefa from "./NovaTarefa";
import ListaTarefas from "./ListaTarefas";

import { useContadorDeTarefas } from "../hooks/useContadorDeTarefas";
import type { Tarefa } from "../types/Tarefa";

interface PainelTarefasProps {
  tarefasIniciais: Tarefa[];
}

export default function PainelTarefas({
  tarefasIniciais
}: PainelTarefasProps) {
  const [tarefas, setTarefas] =
    useState<Tarefa[]>(tarefasIniciais);

  const total = useContadorDeTarefas(tarefas);

  function adicionarTarefa(texto: string) {
    setTarefas((atuais) => {
      const proximoId =
        Math.max(0, ...atuais.map((t) => t.id)) + 1;

      const novaTarefa: Tarefa = {
        id: proximoId,
        texto,
        concluida: false
      };

      return [...atuais, novaTarefa];
    });
  }

  return (
    <section className="painel">
      <div className="painel-topo">
        <h2>Minhas tarefas</h2>

        <span
          className="contador"
          data-testid="contador-tarefas"
        >
          {total} {total === 1 ? "tarefa" : "tarefas"}
        </span>
      </div>

      <NovaTarefa onAdicionar={adicionarTarefa} />

      <ListaTarefas tarefas={tarefas} />
    </section>
  );
}

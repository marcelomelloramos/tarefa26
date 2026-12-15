
import type { Tarefa } from "../types/Tarefa";

const tarefasIniciais: Tarefa[] = [
  {
    id: 1,
    texto: "Revisar conceitos de Next.js",
    concluida: false
  },
  {
    id: 2,
    texto: "Criar um hook personalizado",
    concluida: true
  },
  {
    id: 3,
    texto: "Escrever testes unitários",
    concluida: false
  }
];

export async function buscarTarefas(): Promise<Tarefa[]> {
  return Promise.resolve([...tarefasIniciais]);
}

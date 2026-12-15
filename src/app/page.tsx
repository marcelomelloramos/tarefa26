
import PainelTarefas from "../components/PainelTarefas";
import { buscarTarefas } from "../data/tarefas";

export default async function HomePage() {
  const tarefas = await buscarTarefas();

  return (
    <main className="pagina">
      <div className="container">
        <header className="cabecalho">
          <span className="etiqueta">
            EBAC • FULL STACK
          </span>

          <h1>Gerenciador de Tarefas</h1>

          <p>
            Organize suas atividades e acompanhe
            a quantidade de tarefas cadastradas.
          </p>
        </header>

        <PainelTarefas tarefasIniciais={tarefas} />
      </div>
    </main>
  );
}

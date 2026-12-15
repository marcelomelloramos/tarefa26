
"use client";

import {
  useState,
  type FormEvent
} from "react";

interface NovaTarefaProps {
  onAdicionar: (texto: string) => void;
}

export default function NovaTarefa({
  onAdicionar
}: NovaTarefaProps) {
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const textoLimpo = texto.trim();

    if (!textoLimpo) {
      setErro("Digite uma tarefa válida.");
      return;
    }

    onAdicionar(textoLimpo);
    setTexto("");
    setErro("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Formulário de nova tarefa"
      className="formulario"
      noValidate
    >
      <label htmlFor="nova-tarefa">
        Nova tarefa
      </label>

      <div className="formulario-linha">
        <input
          id="nova-tarefa"
          type="text"
          value={texto}
          onChange={(event) => {
            setTexto(event.target.value);
            setErro("");
          }}
          placeholder="O que você precisa fazer?"
          maxLength={120}
        />

        <button
          type="submit"
          disabled={!texto.trim()}
        >
          Adicionar tarefa
        </button>
      </div>

      {erro && (
        <p role="alert" className="mensagem-erro">
          {erro}
        </p>
      )}
    </form>
  );
}

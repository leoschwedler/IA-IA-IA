import Confete from "./confete";

const etapas = [
  { nome: "Design da página", status: "Concluído", estado: "feito" },
  { nome: "Conteúdo e textos", status: "Em andamento", estado: "atual" },
  { nome: "Testes e ajustes finais", status: "Em breve", estado: "espera" },
];

const SEGMENTOS = 10;
const PREENCHIDOS = 4;

export default function Home() {
  return (
    <div className="pagina">
      <Confete />
      <div className="fita" aria-hidden="true" />

      <main className="centro">
        <span className="selo">
          <i aria-hidden="true" /> Em obras
        </span>

        <h1>
          Estamos construindo algo <mark>novo</mark>.
        </h1>
        <p className="lead">
          Esta página ainda está sendo montada. Volte em breve para ver o
          resultado.
        </p>

        <section className="painel" aria-label="Andamento da obra">
          <div className="topo-painel">
            <span>Andamento</span>
            <strong>{PREENCHIDOS * 10}%</strong>
          </div>

          <div
            className="segmentos"
            role="img"
            aria-label={`Progresso: ${PREENCHIDOS * 10}%`}
          >
            {Array.from({ length: SEGMENTOS }, (_, i) => (
              <span key={i} className={i < PREENCHIDOS ? "cheio" : undefined} />
            ))}
          </div>

          <ol className="etapas">
            {etapas.map((e) => (
              <li key={e.nome} data-estado={e.estado}>
                <span className="marcador" aria-hidden="true" />
                <span className="nome">{e.nome}</span>
                <small>{e.status}</small>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <div className="fita" aria-hidden="true" />
    </div>
  );
}

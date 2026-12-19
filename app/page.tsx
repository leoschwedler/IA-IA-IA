const especies = [
  { emoji: "🐵", nome: "Macaco-prego", cientifico: "Sapajus apella", descricao: "Habilidoso, usa pedras como ferramenta para quebrar cocos. Vive nas florestas do Brasil." },
  { emoji: "🦧", nome: "Orangotango", cientifico: "Pongo pygmaeus", descricao: "Moradores das árvores de Bornéu e Sumatra. Seus braços chegam a 2 metros de envergadura." },
  { emoji: "🦍", nome: "Gorila-da-montanha", cientifico: "Gorilla beringei", descricao: "Pacífico e pesado, passa o dia comendo folhas e brotos nas montanhas da África Central." },
  { emoji: "🐒", nome: "Macaco-aranha", cientifico: "Ateles", descricao: "Sua cauda forte funciona como uma quinta mão para se pendurar nos galhos." },
  { emoji: "🐵", nome: "Mico-leão-dourado", cientifico: "Leontopithecus rosalia", descricao: "Pequeno e alaranjado, símbolo da Mata Atlântica e da luta contra a extinção." },
  { emoji: "🐒", nome: "Bugio", cientifico: "Alouatta", descricao: "Seu rugido é ouvido a mais de 4 km de distância pela floresta." },
];

const fatos = [
  { valor: "≈ 260", rotulo: "espécies de macacos" },
  { valor: "98,8%", rotulo: "do DNA que dividimos com o chimpanzé" },
  { valor: "até 40 km/h", rotulo: "velocidade do babuíno em corrida" },
];

export default function Home() {
  return (
    <div className="wrap">
      <header>
        <div className="eyebrow">Primatas do mundo todo</div>
        <h1>
          Bem-vindo ao <span>Reino dos Macacos</span>
        </h1>
        <div className="big" aria-hidden="true">
          🐒 🦧 🦍 🐵
        </div>
        <p className="lead">
          Mais de 260 espécies de primatas vivem em florestas, savanas e
          montanhas. Conheça algumas das mais curiosas.
        </p>
      </header>

      <div className="facts">
        {fatos.map((f) => (
          <div key={f.rotulo}>
            <b>{f.valor}</b>
            <small>{f.rotulo}</small>
          </div>
        ))}
      </div>

      <main className="grid">
        {especies.map((e) => (
          <article className="card" key={e.nome}>
            <div className="face" aria-hidden="true">
              {e.emoji}
            </div>
            <h2>{e.nome}</h2>
            <div className="sci">{e.cientifico}</div>
            <p>{e.descricao}</p>
          </article>
        ))}
      </main>

      <footer>
        Feito com Next.js. Respeite os macacos: não alimente primatas
        selvagens.
      </footer>
    </div>
  );
}

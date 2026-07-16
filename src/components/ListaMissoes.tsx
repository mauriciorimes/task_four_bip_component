import type { Missao } from '../types/Missao';

interface ListaMissoesProps {
  missoes: Missao[];
}

const ROTULO_DIFICULDADE: Record<Missao['dificuldade'], string> = {
  facil: 'Fácil',
  media: 'Média',
  dificil: 'Difícil',
};

const COR_DIFICULDADE: Record<Missao['dificuldade'], string> = {
  facil: 'success',
  media: 'warning',
  dificil: 'danger',
};

// Componente de apresentação: recebe as missões prontas via props
// e apenas exibe — quem guarda o estado é o App.
function ListaMissoes({ missoes }: ListaMissoesProps) {
  if (missoes.length === 0) {
    return (
      <div className="alert alert-info" role="alert">
        O Bip ainda não aprendeu nenhuma missão. Ensine a primeira! 🤖
      </div>
    );
  }

  return (
    <div className="d-flex flex-column gap-3">
      {missoes.map((missao) => (
        <div key={missao.id} className="card shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-start">
              <h3 className="h6 card-title mb-2">{missao.nome}</h3>
              <span className={`badge text-bg-${COR_DIFICULDADE[missao.dificuldade]}`}>
                {ROTULO_DIFICULDADE[missao.dificuldade]}
              </span>
            </div>
            <p className="card-text mb-2">
              O Bip aprendeu a <strong>{missao.acao.toLowerCase()}</strong>:
            </p>
            <ol className="list-group list-group-numbered list-group-flush">
              {missao.passos.map((passo, indice) => (
                <li key={indice} className="list-group-item py-1">
                  {passo}
                </li>
              ))}
            </ol>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ListaMissoes;

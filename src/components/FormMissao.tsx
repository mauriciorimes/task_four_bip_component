import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Missao } from '../types/Missao';

// Props do formulário: o componente pai (App) passa um callback
// que recebe a missão criada — é assim que o filho "conversa" com o pai.
interface FormMissaoProps {
  onSalvar: (missao: Omit<Missao, 'id'>) => void;
}

const ACOES_DO_BIP = ['Dormir', 'Acordar', 'Dançar', 'Acenar', 'Cantar'];

function FormMissao({ onSalvar }: FormMissaoProps) {
  // Formulário controlado: cada campo tem seu próprio estado.
  const [nome, setNome] = useState('');
  const [acao, setAcao] = useState(ACOES_DO_BIP[0]);
  const [dificuldade, setDificuldade] = useState<Missao['dificuldade']>('facil');
  const [passos, setPassos] = useState('');
  const [enviado, setEnviado] = useState(false);

  // useEffect reativo: o título da aba acompanha o que a criança digita.
  useEffect(() => {
    document.title = nome.trim()
      ? `Bip 🤖 aprendendo: ${nome}`
      : 'Bip 🤖 — Ensine o robozinho';
  }, [nome]);

  // Feedback temporário: a mensagem de sucesso some sozinha após 3s.
  useEffect(() => {
    if (!enviado) return;
    const timer = setTimeout(() => setEnviado(false), 3000);
    return () => clearTimeout(timer);
  }, [enviado]);

  function handleSubmit(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    // Envia os dados ao pai através do callback recebido via props.
    onSalvar({
      nome: nome.trim(),
      acao,
      dificuldade,
      passos: passos
        .split('\n')
        .map((passo) => passo.trim())
        .filter((passo) => passo !== ''),
    });

    // Limpa o formulário e mostra o feedback.
    setNome('');
    setAcao(ACOES_DO_BIP[0]);
    setDificuldade('facil');
    setPassos('');
    setEnviado(true);
  }

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-primary text-white">
        <h2 className="h5 mb-0">🤖 Ensinar uma nova missão ao Bip</h2>
      </div>
      <div className="card-body">
        {enviado && (
          <div className="alert alert-success" role="alert">
            O Bip aprendeu a missão! 🎉
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="nome" className="form-label">
              Nome da missão
            </label>
            <input
              id="nome"
              type="text"
              className="form-control"
              placeholder="Ex.: Hora de dormir"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="acao" className="form-label">
                O que o Bip vai aprender?
              </label>
              <select
                id="acao"
                className="form-select"
                value={acao}
                onChange={(e) => setAcao(e.target.value)}
              >
                {ACOES_DO_BIP.map((opcao) => (
                  <option key={opcao} value={opcao}>
                    {opcao}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="dificuldade" className="form-label">
                Dificuldade
              </label>
              <select
                id="dificuldade"
                className="form-select"
                value={dificuldade}
                onChange={(e) =>
                  setDificuldade(e.target.value as Missao['dificuldade'])
                }
              >
                <option value="facil">Fácil</option>
                <option value="media">Média</option>
                <option value="dificil">Difícil</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="passos" className="form-label">
              Passos do algoritmo (um por linha)
            </label>
            <textarea
              id="passos"
              className="form-control"
              rows={4}
              placeholder={'Ex.:\nEscovar os dentes\nDeitar na caminha\nFechar os olhos'}
              value={passos}
              onChange={(e) => setPassos(e.target.value)}
              required
            />
            <div className="form-text">
              Cada linha vira um passo que o Bip executa em ordem.
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Ensinar o Bip 🚀
          </button>
        </form>
      </div>
    </div>
  );
}

export default FormMissao;

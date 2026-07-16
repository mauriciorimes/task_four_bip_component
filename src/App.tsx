import { useEffect, useState } from 'react';
import FormMissao from './components/FormMissao';
import ListaMissoes from './components/ListaMissoes';
import type { Missao } from './types/Missao';

// Missão que "já existe no sistema" — simula o retorno de uma API.
const MISSAO_INICIAL: Missao = {
  id: 1,
  nome: 'Hora de dormir',
  acao: 'Dormir',
  dificuldade: 'facil',
  passos: ['Guardar os brinquedos', 'Escovar os dentes', 'Deitar na caminha', 'Fechar os olhos'],
};

function App() {
  // O App é o dono do estado: a lista de missões que o Bip já aprendeu.
  const [missoes, setMissoes] = useState<Missao[]>([]);
  const [carregando, setCarregando] = useState(true);

  // useEffect ao carregar: simula uma requisição que busca as missões
  // já ensinadas ao Bip (1,2s de espera, como uma API real).
  useEffect(() => {
    const timer = setTimeout(() => {
      setMissoes([MISSAO_INICIAL]);
      setCarregando(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Callback passado ao formulário filho: recebe os dados digitados
  // e adiciona a nova missão à lista.
  function adicionarMissao(dados: Omit<Missao, 'id'>) {
    setMissoes((anteriores) => [
      ...anteriores,
      { ...dados, id: Date.now() },
    ]);
  }

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container">
        <header className="text-center mb-4">
          <h1 className="display-6">
            Bip <span role="img" aria-label="robô">🤖</span>
          </h1>
          <p className="text-secondary mb-0">
            Ensine o robozinho criando pequenos algoritmos, passo a passo.
          </p>
        </header>

        <div className="row g-4">
          <div className="col-lg-6">
            <FormMissao onSalvar={adicionarMissao} />
          </div>

          <div className="col-lg-6">
            <h2 className="h5 mb-3">
              Missões que o Bip já aprendeu{' '}
              {!carregando && (
                <span className="badge text-bg-secondary">{missoes.length}</span>
              )}
            </h2>

            {carregando ? (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Carregando...</span>
                </div>
                <p className="text-secondary mt-2 mb-0">
                  Acordando o Bip... 💤
                </p>
              </div>
            ) : (
              <ListaMissoes missoes={missoes} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

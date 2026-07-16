// Interface que representa uma "missão": um pequeno algoritmo
// que a criança monta para ensinar algo ao robozinho Bip.
export interface Missao {
  id: number;
  nome: string;        // ex.: "Hora de dormir"
  acao: string;        // ação que o Bip vai aprender (dormir, dançar...)
  dificuldade: 'facil' | 'media' | 'dificil';
  passos: string[];    // passos do algoritmo, em ordem
}

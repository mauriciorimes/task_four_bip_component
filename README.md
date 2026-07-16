# Bip 🤖 — Formulário React com Comunicação entre Componentes

Atividade da disciplina **Tecnologias Front-end** aplicada ao contexto do meu TCC:
o **Bip**, um software que ensina programação a crianças por meio de um robozinho
que aprende pequenos algoritmos (como "ensinar o Bip a dormir").

Neste formulário, a criança (ou o educador) **ensina uma nova missão ao Bip**:
dá um nome à missão, escolhe a ação que o robô vai aprender, define a
dificuldade e escreve os passos do algoritmo, um por linha. As missões
ensinadas aparecem em uma lista ao lado.

## 🚀 Como executar

```bash
npm install
npm run dev
```

Depois, abra http://localhost:5173 no navegador.

## ✅ Requisitos da atividade e onde estão no código

| Requisito | Onde |
|---|---|
| `useState` (formulário controlado) | [`src/components/FormMissao.tsx`](src/components/FormMissao.tsx) — um estado por campo (`nome`, `acao`, `dificuldade`, `passos`) |
| `onSubmit` | [`src/components/FormMissao.tsx`](src/components/FormMissao.tsx) — `handleSubmit` com `preventDefault` |
| Callback via props (filho → pai) | `FormMissao` recebe `onSalvar` do [`App`](src/App.tsx), que guarda a lista de missões |
| Interfaces TypeScript | [`src/types/Missao.ts`](src/types/Missao.ts) (dados) e `FormMissaoProps` / `ListaMissoesProps` (props) |
| `useEffect` | 1) título da aba muda enquanto se digita o nome da missão; 2) mensagem de sucesso some sozinha após 3s; 3) no `App`, simulação de API que carrega a missão inicial "Hora de dormir" com spinner |
| Bootstrap | `card`, `form-control`, `form-select`, `form-label`, `row`, `badge`, `alert`, `spinner-border`, `list-group` |
| Organização em pastas | `src/components/`, `src/types/`, `src/App.tsx` |

## 📁 Estrutura

```
src/
├── components/
│   ├── FormMissao.tsx    # formulário controlado + callback + useEffect
│   └── ListaMissoes.tsx  # exibe as missões recebidas via props
├── types/
│   └── Missao.ts         # interface Missao
├── App.tsx               # componente pai: estado da lista + API simulada
└── main.tsx              # ponto de entrada + import do Bootstrap
```

## 🔮 Próximos passos

- Persistir as missões em uma API real (ou `localStorage`)
- Animar o Bip executando os passos da missão na tela
- Validação mais rica dos passos (blocos arrastáveis no estilo Scratch)

## 🛠️ Tecnologias

React 19 · TypeScript · Vite · Bootstrap 5

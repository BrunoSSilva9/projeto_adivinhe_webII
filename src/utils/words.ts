export type Challenge = {
  id: number;
  word: string;
  tip: string;
};

export const WORDS: Challenge[] = [
  { id: 1, word: "CSS", tip: "Linguagem de estilos" },
  { id: 2, word: "REACT", tip: "Biblioteca para criar interfaces Web" },
  { id: 3, word: "HTML", tip: "Linguagem de marcação" },
  {
    id: 4,
    word: "Javascript",
    tip: "Uma das linguagens de programação mais utilizadas no mundo",
  },
  { id: 5, word: "Typescript", tip: "Para adicionar tipagem no Javascript" },
];

export interface WordHint {
  word: string;
  hint: string;
}

const words: WordHint[] = [
  {
    word: "REACT",
    hint: "Biblioteca para criar interfaces Web com Javascript.",
  },
  {
    word: "VITE",
    hint: "Ferramenta de build moderna e rápida para o front-end.",
  },
  {
    word: "TYPESCRIPT",
    hint: "Superset do JavaScript que adiciona tipagem estática.",
  },
  {
    word: "CSS",
    hint: "Linguagem para estilizar páginas web.",
  },
  {
    word: "HTML",
    hint: "Linguagem de marcação para criar páginas web.",
  },
];

export const getRandomWord = (): WordHint => {
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
};

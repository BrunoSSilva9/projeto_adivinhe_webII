import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { Header } from "./components/Header";
import { getRandomWord } from "./utils/words";
import type { WordHint } from "./utils/words";
import "./App.css";

import restartIcon from "./assets/restart.svg";

type GameStatus = "playing" | "won" | "lost";

function App() {
  const [_wordHint, setWordHint] = useState<WordHint>({ word: "", hint: "" });
  const [secretWord, setSecretWord] = useState<string[]>([]);
  const [hint, setHint] = useState("");

  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [usedLetters, setUsedLetters] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState("");

  const [attempts, setAttempts] = useState(10);
  const [gameStatus, setGameStatus] = useState<GameStatus>("playing");
  const [message, setMessage] = useState("");

  // Função para iniciar ou reiniciar o jogo
  const startGame = () => {
    const newWordHint = getRandomWord();
    setWordHint(newWordHint);
    setSecretWord(newWordHint.word.toUpperCase().split(""));
    setHint(newWordHint.hint);

    setGuessedLetters([]);
    setUsedLetters([]);
    setCurrentGuess("");
    setAttempts(10);
    setGameStatus("playing");
    setMessage("");
  };

  useEffect(() => {
    startGame();
  }, []);

  const handleGuess = (e: FormEvent) => {
    e.preventDefault();

    const guess = currentGuess.toUpperCase();
    if (!guess || gameStatus !== "playing") return;

    if (usedLetters.includes(guess)) {
      alert("Você já tentou esta letra.");
      setCurrentGuess("");
      return;
    }

    setUsedLetters((prev) => [...prev, guess]);

    if (secretWord.includes(guess)) {
      setGuessedLetters((prev) => [...prev, guess]);
    } else {
      setAttempts((prev) => prev - 1);
    }

    setCurrentGuess("");
  };

  useEffect(() => {
    if (gameStatus !== "playing") return;

    const uniqueLetters = [...new Set(secretWord)];
    if (uniqueLetters.every((letter) => guessedLetters.includes(letter))) {
      setGameStatus("won");
      setMessage("Parabéns, você venceu!");
    }

    if (attempts === 0) {
      setGameStatus("lost");
      setMessage(`Você perdeu! A palavra era: ${secretWord.join("")}`);
    }
  }, [guessedLetters, attempts, secretWord, gameStatus]);

  const getUsedLetterClass = (letter: string) => {
    if (secretWord.includes(letter)) {
      return "correct";
    }
    return "wrong";
  };

  return (
    <div className="game-container">
      <Header />
      <p className="hint-text">{hint}</p>

      {}
      <button onClick={startGame} className="restart-button">
        <img src={restartIcon} alt="Reiniciar Jogo" />
      </button>

      {}
      <p className="attempts-counter">{attempts} de 10 tentativas</p>

      {}
      <div className="word-display">
        {secretWord.map((letter, index) => (
          <span key={index} className="letter-box">
            {guessedLetters.includes(letter) ? letter : ""}
          </span>
        ))}
      </div>

      {}
      {gameStatus !== "playing" && (
        <div className="game-message">
          <p>{message}</p>
        </div>
      )}

      {}
      <form className="guess-form" onSubmit={handleGuess}>
        <label htmlFor="guess">Palpite:</label>
        <input
          id="guess"
          type="text"
          maxLength={1}
          value={currentGuess}
          onChange={(e) => setCurrentGuess(e.target.value)}
          disabled={gameStatus !== "playing"}
          autoFocus
        />
        <button type="submit" disabled={gameStatus !== "playing"}>
          Confirmar
        </button>
      </form>

      {}
      <div className="used-letters">
        <h3>Letras utilizadas</h3>
        <div className="letters-grid">
          {usedLetters.sort().map((letter) => (
            <span
              key={letter}
              className={`letter-box ${getUsedLetterClass(letter)}`}
            >
              {letter}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;

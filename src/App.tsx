import styles from "./app.module.css";
import { useEffect, useState } from "react";

import { WORDS, type Challenge } from "./utils/words";

import { Header } from "./components/Header";
import { Tip } from "./components/Tip";
import { Letter } from "./components/Letter";
import { Input } from "./components/Input";
import { Button } from "./components/Button";
import { LettersUsed } from "./components/LettersUsed";

export function App() {
  const [letter, setLetter] = useState("")
  const [attempts, setAttempts] = useState(0) 
  const [challenge, setChallenge] = useState<Challenge | null>(null)

  function handleRestartGame() {
    alert("Reiniciar o jogo!");
  }

  function startGame() {
    const index = Math.floor(Math.random() * WORDS.length)
    const randomWord= WORDS[index]
    setChallenge(randomWord)

    setAttempts(0) // sempre que o jogo começa o attempts é resetado  
    setLetter("") // reseta o letter
  }

  useEffect(() => {
    startGame();
  }, []);

  return (
    <div className={styles.container}>
      <main>
        <Header current={attempts} max={10} onRestart={handleRestartGame} />

        <Tip tip="Uma das linguagens de programação mais utilizadas" />
        <div className={styles.word}>
          <Letter value="A" />
          <Letter value="B" />
          <Letter value="E" />
          <Letter value="" />
          <Letter value="C" />
        </div>
        <h4>Palpite</h4>
        <div className={styles.guess}>
          <Input autoFocus maxLength={1} placeholder="?" />
          <Button title="Confirmar" />
        </div>
        <LettersUsed />
      </main>
    </div>
  );
}

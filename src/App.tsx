import styles from "./app.module.css";
import { useEffect, useState } from "react";

import { WORDS, type Challenge } from "./utils/words";

import { Header } from "./components/Header";
import { Tip } from "./components/Tip";
import { Letter } from "./components/Letter";
import { Input } from "./components/Input";
import { Button } from "./components/Button";
import { LettersUsed,type LettersUsedProps } from "./components/LettersUsed";

export function App() {
  const [letter, setLetter] = useState("")
  const [attempts, setAttempts] = useState(0) 
  const [challenge, setChallenge] = useState<Challenge | null>(null)
  const [lettersUsed, setLettersUsed] = useState<LettersUsedProps[]>([]) 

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

  function handleConfirm(){
    if(!challenge){
      return
    }
    if(!letter.trim()){ // verifica se o usuario digitou a letra
      return alert("Digite uma letra")
    }

    

    //recuperar o que o usuario digitou 
    const value = letter.toUpperCase()
    const exists = lettersUsed.find((used)=> used.value.toUpperCase() === value)

    if(exists){
      return alert("Você já utilizou a letra " + value)
    }


    //salvar a letra
    setLettersUsed((prevState)=>[...prevState, {value, correct: false}])

    //limpa o campo
    setLetter("")
  }
  useEffect(() => {
    startGame();
  }, []);

  if(!challenge){
    return
  }
  return (
    <div className={styles.container}>
      <main>
        <Header current={attempts} max={10} onRestart={handleRestartGame} />

        <Tip tip="Uma das linguagens de programação mais utilizadas" />
        <div className={styles.word}>
          {challenge.word.split("").map(()=>(

            <Letter value="" />
          ))}
         
        </div>
        <h4>Palpite</h4>
        <div className={styles.guess}>
          <Input  
            autoFocus 
            maxLength={1} 
            placeholder="?" 
            value={letter}
            onChange={(e)=> setLetter(e.target.value)} 
            />
          <Button title="Confirmar" onClick={handleConfirm} />
        </div>
        <LettersUsed data={lettersUsed}/>
      </main>
    </div>
  );
}

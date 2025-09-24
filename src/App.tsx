import styles from "./app.module.css";
import { useEffect, useState, useRef } from "react";

import { WORDS, type Challenge } from "./utils/words";

import { Header } from "./components/Header";
import { Tip } from "./components/Tip";
import { Letter } from "./components/Letter";
import { Input } from "./components/Input";
import { Button } from "./components/Button";
import { LettersUsed,type LettersUsedProps } from "./components/LettersUsed";

export function App() {
  const [score,setScore] = useState(0)
  const [letter, setLetter] = useState("")
  const [challenge, setChallenge] = useState<Challenge | null>(null)
  const [lettersUsed, setLettersUsed] = useState<LettersUsedProps[]>([])
  const [shake, setShake] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null);
  const ATTEMPTS_MARGIN = 5

  function handleRestartGame() {
     const isConfirmed = window.confirm("Você tem certe que deseja reiniciar?")// para saber se o usuario confirmou se quer reiniciar
     if(isConfirmed){
      startGame()
     }
  }

  function startGame() {
    const index = Math.floor(Math.random() * WORDS.length)
    const randomWord= WORDS[index]
    setChallenge(randomWord)

    setScore(0) // sempre que o jogo começa o score é resetado  
    setLetter("") // reseta o letter
    setLettersUsed([])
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
      setLetter("")
      return alert("Você já utilizou a letra " + value)
    }

    //identificando quantas letras ele encontrou 
    const hits = challenge.word.toUpperCase().split("").filter((char)=> char === value).length

    // se for maior que zero é um acerto 
    const correct = hits > 0
    const currentScore = score + hits // score mais a quantidade de acerto


    //salvar a letra
    setLettersUsed((prevState)=>[...prevState, {value, correct}])

    setScore(currentScore)

    //limpa o campo
    setLetter("")

    // verificar se o usuário não acertou 
    if(!correct){
      setShake(true)

      setTimeout(()=> setShake(false),300) //desativa ele depois de um tempo
    }
    
    //bota o foco no input
    inputRef.current?.focus();


   
  }

  function endGame(message:string){
    alert(message)
    startGame()
 }

  useEffect(() => {
    startGame();
  }, []);

  useEffect(()=>{
   if(!challenge){
    return
   }

      setTimeout(()=>{
        if(score === challenge.word.length){
          return endGame("Parabéns você descobriu a palavra")
        }

        const attemptLimit = challenge.word.length + ATTEMPTS_MARGIN
        if(lettersUsed.length === attemptLimit){ // se ele chegou no limite de tentativas 
          return endGame("Que pena, você usou todas tentativas")
        }

   },200)

  },[score,lettersUsed.length])

  if(!challenge){
    return 
  }
  return (
    <div className={styles.container}>
      <main>
        <Header current={lettersUsed.length} max={challenge.word.length + ATTEMPTS_MARGIN} onRestart={handleRestartGame} />

        <Tip tip={challenge.tip}/>

        <div className={`${styles.word} ${ shake && styles.shake}`}>
          {challenge.word.split("").map((letter,index)=>{
            const letterUsed = lettersUsed.find(
              (user)=> user.value.toUpperCase() === letter.toUpperCase())

            return <Letter 
                    key={index} 
                    value={letterUsed?.value} 
                    color={letterUsed?.correct ? "correct" : "default"}/>
          })}
         
        </div>
        <h4>Palpite</h4>
        <div className={styles.guess}>
          <Input  
           ref={inputRef}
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

  //src/App.tsx
import styles from "./app.module.css"


import { Header } from "./components/Header"
import {Tip} from "./components/Tip"
import { Letter } from "./components/Letter"

export function App() {

  function handleRestartGame(){
    alert("Reiniciar o jogo!")
  }

  return (
    <div className={styles.container}>
      <main>
        <Header current={5} max={10} onRestart={handleRestartGame}/>

        <Tip tip="Uma das linguagens de programação mais utilizadas"/>
      <div className={styles.word}>
        <Letter value="A"/>
        <Letter value="B"/>
        <Letter value="E"/>
        <Letter value=""/>
        <Letter value="C"/>
      </div>
        </main>
    </div>
  )
}



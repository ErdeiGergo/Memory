import { createContext, useEffect, useState } from "react"
import { Card } from "./components/Card";

type flippedCardsContextType = {
  flippedCards: string[],
  addCard: (c:string) => void
}

export const flippedCardsContext = createContext<flippedCardsContextType>({
  flippedCards: [],
  addCard: () => {}
})

const App = () => {
  const [cards, serCars] = useState<string[]>([])
  const [flippedCards, setFlippedCards] = useState<string[]>([])

  useEffect(() => {
    const emojis = [
      "😍", "🍔", "😜", "🐈‍⬛",
      "😎", "💀", "🐵", "🐸"];

      serCars([...emojis,...emojis]
        .sort((_, __)=>{return Math.floor(Math.random() * 3) - 1})
      );

  },[])

  return (
    <flippedCardsContext.Provider value={{
      addCard: (c:string) => { setFlippedCards(perv => [...perv, c])},
      flippedCards: flippedCards
    }}>
      <div className="cardWrapper">
        { cards.map((e)=><Card symbol={e}/>)}
      </div>
    </flippedCardsContext.Provider>
  )
}

export default App
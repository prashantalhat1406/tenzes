import Die from "./components/Die";
import { useState } from "react";
import nanoid from "nanoid";

export default function App() {
  const [dice, setDice] = useState(generateDiceArray());

  function generateDiceArray() {
    const result = [];
    for (let i = 0; i < 10; i++) {
      result.push({
        value: Math.floor(Math.random() * 6) + 1,
        isHeld: true,
        id: nanoid(),
      });
    }
    return result;
  }

  const diceElements = dice.map((dieObject) => (
    <Die
      key={dieObject.id}
      value={dieObject.value}
      isHeld={dieObject.isHeld}
      onClick={() => holdDice(dieObject.id)}
    />
  ));

  function newDice() {
    // setDice(generateDiceArray());
    setDice((oldDice) =>
      oldDice.map((die) => {
        return !die.isHeld
          ? die
          : { ...die, value: Math.floor(Math.random() * 6) + 1 };
      }),
    );
  }

  function holdDice(id) {
    setDice((oldDice) =>
      oldDice.map((die) => {
        return die.id === id ? { ...die, isHeld: !die.isHeld } : die;
      }),
    );
  }

  return (
    <main className="main-container">
      <div className="die-container">{diceElements}</div>
      <button className="roll-dice" onClick={newDice}>
        {" "}
        Roll New Dice
      </button>
    </main>
  );
}

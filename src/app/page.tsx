"use client"
import { useState, useEffect } from "react";

export default function HomePage() {
  const [correctPin, setCorrectPin] = useState<string>("");
  const [pinNumbers, setPinNumbers] = useState<number[]>([]);
  const [guesses, setGuesses] = useState<{
    text: {
      letter: string;
      color: string;
    }[]
  }[]>([]);
  const [lengthStatus, setLengthStatus] = useState<string>("");

  const addNumber = (number: number) => {
    if (pinNumbers.length < 9) {
      setPinNumbers(prev => [...prev, number]);
    }
  };

  const removeNumber = () => {
    setPinNumbers(prev => prev.slice(0, -1));
  };

  const checkPin = () => {
    const splitedCorrectPin = correctPin.split("");

    let data = [];

    if (splitedCorrectPin.length < pinNumbers.length) {
      setLengthStatus("to long");
    } else if (splitedCorrectPin.length > pinNumbers.length) {
      setLengthStatus("to short");
    } else {
      setLengthStatus("correct length");
    }

    for (let i = 0; i < pinNumbers.length; i++) {
      if (Number(splitedCorrectPin[i]) === pinNumbers[i]) {
        data[i] = {
          letter: pinNumbers[i].toString(),
          color: "green"
        };
      }
      else if (splitedCorrectPin.includes(pinNumbers[i].toString())) {
        data[i] = {
          letter: pinNumbers[i].toString(),
          color: "yellow"
        };
      }
      else {
        data[i] = {
          letter: pinNumbers[i].toString(),
          color: "red"
        };
      }
    }

    setGuesses(prev => [{ text: data }, ...prev]);
    setPinNumbers([]);

    console.log(correctPin);

    if (pinNumbers.length === splitedCorrectPin.length && data.every(el => el.color === "green")) {
      setLengthStatus("You win!");
    }
  };

  useEffect(() => {
    // genearte random pin
    const numbers = Math.floor(Math.random() * 8 + 2);

    for (let i = 0; i < numbers; i++) {
      setCorrectPin(prev => prev + Math.floor(Math.random() * 10).toString());
    }
  }, []);

  return (
    <main>
      <div className="center">
        <div className="pin">
          <div className="screen">
            {pinNumbers.map((el, i) => {
              return (
                <span className="pinNumber" key={i}>{el}</span>
              )
            })}
          </div>

          <div className="buttons">
            <div><button onClick={() => addNumber(1)}>1</button></div>
            <div><button onClick={() => addNumber(2)}>2</button></div>
            <div><button onClick={() => addNumber(3)}>3</button></div>
            <div><button onClick={() => addNumber(4)}>4</button></div>
            <div><button onClick={() => addNumber(5)}>5</button></div>
            <div><button onClick={() => addNumber(6)}>6</button></div>
            <div><button onClick={() => addNumber(7)}>7</button></div>
            <div><button onClick={() => addNumber(8)}>8</button></div>
            <div><button onClick={() => addNumber(9)}>9</button></div>
            <div><button onClick={removeNumber}>Back</button></div>
            <div><button onClick={() => addNumber(0)}>0</button></div>
            <div><button onClick={checkPin}>GO</button></div>
          </div>
        </div>
      </div>

      <div className="guesses">
        <div className="lengthStatus">{lengthStatus}</div>
        {guesses.map((el, i) => {
          return (
            <div key={i}>
              {el.text.map((letter, index) => {
                return <span className={letter.color} key={index}>{letter.letter}</span>;
              })}
            </div>
          )
        })}
      </div>
    </main>
  )
}
import "./styles.css";
import React, { useState, useRef, useEffect } from "react";

const otp_digit_count = 5;
export default function App() {
  const [inputArr, setInputArr] = useState(new Array(otp_digit_count).fill(""));

  const handleOnChange = (value, index) => {
    if (isNaN(value)) return;
    console.log(value);
    const newVal = value.trim();
    const newArr = [...inputArr];
    newArr[index] = newVal.slice(-1);

    setInputArr(newArr);
    value && refArr.current[index + 1]?.focus();
  };

  const refArr = useRef([]);
  useEffect(() => {
    refArr.current[0].focus();
  }, []);

  function handleKeyDown(e, index) {
    console.log(e);
    if (!e.target.value && e.key === "Backspace") {
      refArr.current[index - 1]?.focus();
    }
  }
  return (
    <div className="App">
      <h1>Validate Otp</h1>
      {inputArr.map((input, index) => {
        return (
          <input
            className="otp-input"
            key={index}
            type="text"
            value={inputArr[index]}
            ref={(input) => {
              refArr.current[index] = input;
            }}
            onChange={(e) => handleOnChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          />
        );
      })}
    </div>
  );
}

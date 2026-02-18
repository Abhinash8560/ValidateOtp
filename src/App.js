import "./styles.css";
import React, { useState, useRef, useEffect } from "react";

const otp_digit_count = 5;

export default function App() {
  const [inputArr, setInputArr] = useState(new Array(otp_digit_count).fill(""));
  const [generatedOTP, setGeneratedOTP] = useState("");
  const refArr = useRef([]);

  const handleOnChange = (value, index) => {
    if (isNaN(value)) return;
    const newVal = value.trim();
    const newArr = [...inputArr];
    newArr[index] = newVal.slice(-1);
    setInputArr(newArr);
    value && refArr.current[index + 1]?.focus();
  };

  function handleKeyDown(e, index) {
    if (!e.target.value && e.key === "Backspace") {
      refArr.current[index - 1]?.focus();
    }
  }

  function generateOtp() {
    let otp = "";
    for (let i = 0; i < otp_digit_count; i++) {
      otp += Math.floor(Math.random() * 10);
    }
    setGeneratedOTP(otp);
    setInputArr(otp.split("")); // keep inputArr in sync
  }

  useEffect(() => {
    generateOtp(); // generate first OTP
    const interval = setInterval(() => {
      generateOtp();
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <h1>Validate Otp</h1>
      {inputArr.map((input, index) => (
        <input
          className="otp-input"
          key={index}
          type="text"
          value={inputArr[index]}
          ref={(input) => (refArr.current[index] = input)}
          onChange={(e) => handleOnChange(e.target.value, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
        />
      ))}
      <p>Generated OTP: {inputArr}</p>
    </div>
  );
}

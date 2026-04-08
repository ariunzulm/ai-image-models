"use client";

import { ChangeEvent, useState } from "react";
import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export default function Gemini() {
  const [message, setMessage] = useState("");
  const [value, setValue] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const onClick = async () => {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: value,
    });

    setMessage(response?.text ?? "");
  };

  return (
    <div className="flex flex-col  items-center justify-center h-300">
      <input value={value} onChange={handleChange} className="border" />
      <button onClick={onClick}>Generate</button>
      <div>{message}</div>
    </div>
  );
}
// propmt input tei holboh
// image state - zurag
// onchange - setpropt
//gem - token env

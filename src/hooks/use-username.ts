import { nanoid } from "nanoid";
import { useEffect, useState } from "react";
const ANIMALS = ["wolf", "tiger", "eagle", "shark", "panther", "falcon"];
const STORAGE_KEY = "chat_username";

const generateUsername = () => {
  const word = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  return `anonymous-${word}_${nanoid(5)}`;
};
export const useUsername = () => {
  const [username, setUsername] = useState("");

  useEffect(() => {
    let storedUsername = localStorage.getItem(STORAGE_KEY);
    if (!storedUsername) {
      storedUsername = generateUsername();
      localStorage.setItem(STORAGE_KEY, storedUsername);
    }
    setUsername(storedUsername);
  }, []);
  return { username };
};

import { useState } from "react";
import { useContext, createContext } from "react";

const ThemeProviderContext = createContext();

export const ThemeContextComponent = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [searchTerm, setSearchTerm] = useState("cat");
  const toggleDarkTheme = () => {
    const newDarkTheme = !isDark;
    setIsDark(newDarkTheme);
    const body = document.querySelector("body");
    body.classList.toggle("dark-theme", newDarkTheme);
    console.log(body);
  };
  return (
    <ThemeProviderContext.Provider
      value={{ isDark, toggleDarkTheme, searchTerm, setSearchTerm }}
    >
      {children}
    </ThemeProviderContext.Provider>
  );
};

const useTheme = () => {
  const { isDark, toggleDarkTheme } = useContext(ThemeProviderContext);
  return { isDark, toggleDarkTheme };
};

export const useSearchTerm = () => {
  const { searchTerm, setSearchTerm } = useContext(ThemeProviderContext);
  return { searchTerm, setSearchTerm };
};

export default useTheme;

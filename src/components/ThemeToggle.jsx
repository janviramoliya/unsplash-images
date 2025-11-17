import useTheme from "../context";
import { BsFillMoonFill, BsFillSunFill } from "react-icons/bs";

const ThemeToggle = () => {
  const { isDark, toggleDarkTheme } = useTheme();

  return (
    <section className="toggle-container">
      <button className={"dark-toggle"} onClick={toggleDarkTheme}>
        {isDark ? (
          <BsFillSunFill className="toggle-icon" />
        ) : (
          <BsFillMoonFill className="toggle-icon" />
        )}
      </button>
    </section>
  );
};

export default ThemeToggle;

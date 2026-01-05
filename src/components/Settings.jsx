import { useContext } from "react";
import { AppSettingsContext } from "../context/AppSettingsContext";

const Settings = () => {
  const { theme,setTheme,fontSize,setFontSize } =
    useContext(AppSettingsContext);

  return (
    <div className="p-4 border rounded">
      <h2>Settings</h2>

      <button onClick={() => setTheme(theme==="light"?"dark":"light")}>Toggle Theme</button>

      <br /><br />

      <button onClick={() =>setFontSize(fontSize +2)}>Increase Font</button></div>
  );
};

export default Settings;

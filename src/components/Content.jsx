import { useContext } from "react";
import { AppSettingsContext } from "../context/AppSettingsContext";

const Content=()=>{
  const { theme,fontSize}=useContext(AppSettingsContext);

  return (
    <div style={{background: theme ==="light"? "red" : "yellow", color:theme ==="light"? "black" :"gray", fontSize: fontSize, padding: "20px",marginTop: "20px" }}>
      <h1>App Content</h1>
      <p>Theme:{theme}</p>
      <p>Font Size:{fontSize}px</p>
    </div>
  );
};

export default Content;

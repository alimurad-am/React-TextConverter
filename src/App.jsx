import { useState } from "react";

function App() {
  const [text, setText] = useState("");

  function textChange(event) {
    setText(event.target.value);
  }

  function upperCase() {
    setText(text.toUpperCase());
  }

  function lowerCase() {
    setText(text.toLowerCase());
  }

  return (
    <>
      <div className="outer-container">
        <div className="heading">
          <h1>Text Case Converter</h1>
        </div>
        <div className="inner-container">
          <input onChange={textChange} type="text" />
          <div className="btn-div">
            <button onClick={upperCase}>UPPERCASE</button>
            <button onClick={lowerCase}>lowercase</button>
          </div>
        </div>
        <div className="result-div">
        <p>
          {text}
        </p>
        </div>
      </div>
    </>
  );
}

export default App;

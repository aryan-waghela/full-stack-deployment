import { useState } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState("");

  const handleSubmit = () => {
    fetch("http://localhost:4000/api/message")
      .then((res) => res.json())
      .then((data) => setData(data.message))
      .catch((err) => setData(err));
  };

  return (
    <>
      <h1>Welcome to SPYDI'S WEB'</h1>
      <h2>{`Message: ${data}`}</h2>
      <button onClick={handleSubmit}>Fetch Data</button>
      <br />
      <br />
      <button onClick={() => setData("")}>Clear Data</button>
    </>
  );
}

export default App;

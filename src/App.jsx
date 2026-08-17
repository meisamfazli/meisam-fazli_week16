import { useState } from "react";
import Input from "./components/Input";
import Suggestion from "./components/Suggestion";
import cities from "./cities.json";

function App() {
  const [value, setValue] = useState("");

  function handleChange(event) {
    setValue(event.target.value);
  }

  const city = cities.find((city) => city.startsWith(value));

 return (
  <div className="input-container">
    <Input
      value={value}
      handleChange={handleChange}
    />

    {value && city && (
      <Suggestion city={city} />
    )}
  </div>
);
}

export default App;
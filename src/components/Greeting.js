import React, { useState } from "react";
import Output from "./Output";

const Greeting = () => {
  const [changeTest, setChangeText] = useState(false);
  function handelChangeText() {
    setChangeText(true);
  }
  return (
    <div>
      <h2>Hello world!</h2>
      {!changeTest && <Output>It's good to See you.</Output>}
      {changeTest && <Output>Changed!</Output>}

      <button onClick={handelChangeText}>Change Text!</button>
    </div>
  );
};

export default Greeting;

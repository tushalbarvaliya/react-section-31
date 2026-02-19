import React, { useState } from "react";

const Greeting = () => {
  const [changeTest, setChangeText] = useState(false);
  function handelChangeText() {
    setChangeText(true);
  }
  return (
    <div>
      <h2>Hello world!</h2>
      {!changeTest && <p>It's good to See you.</p>}
      {changeTest && <p>Changed!</p>}

      <button onClick={handelChangeText}>Change Text!</button>
    </div>
  );
};

export default Greeting;

import { useState } from "react";

const LearnState = () => {
  const [state, setState] = useState(0);

  //   console.log(state);
  return (
    <div>
      <h3>Hello bro</h3>
      <h4>This is your Favourite Number: {state}</h4>
      <button onClick={() => setState(state + 1)}>Increase Number</button>
      <button onClick={() => setState(state - 1)}>Decrease Number</button>
      <br />
      <br />
      <br />
      <br />
      <br />
    </div>
  );
};

export default LearnState;

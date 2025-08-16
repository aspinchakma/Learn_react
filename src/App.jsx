import LearnState from "./LearnState";
import Users from "./Users";

function App() {
  function clickButton() {
    alert("hello");
  }
  const handleButton2 = () => {
    alert("Button 2 Clicked");
  };
  const addFive = (num) => {
    console.log(num);
    alert(num + 5);
  };
  return (
    <div style={{ width: "80%", margin: "10px auto" }}>
      <Users></Users>
      <LearnState></LearnState>
      <button onClick={clickButton}>Click Me</button>
      <button onClick={handleButton2}>Click Me 2</button>
      <button onClick={() => alert("Button 3 Clicked")}>Click Me 3</button>
      <button
        onClick={function () {
          alert("Button 4 Clicked");
        }}
      >
        Click Me 4
      </button>
      <button onClick={() => addFive(10)}>AddFive</button>
      <button
        onClick={function () {
          addFive(10);
        }}
      >
        AddFive
      </button>
    </div>
  );
}

export default App;

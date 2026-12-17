// import Student from "./Student";
import React from "react";
import { useState, useEffect } from "react";
// function Child(props) {
//   return (
//     <>
//     {/* <Student student={props.student} /> */}

//     </>
//   )
// }

function Child(){
  
  const [name, setName] = useState("");
  const [count, setCount] = useState(0);
  const [greeting, setGreeting] = useState("hello.");

  useEffect(() => {
      setGreeting(`  Welcome to React ${name}!`);
  }, [name]);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <br />
      <br />
      <input
        type="text"
        placeholder="Type your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      /><br />
      <h2>{greeting}</h2>
    </div>
  );
}

export default Child;
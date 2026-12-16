import { useState } from "react";

function Test() {
  let [value, newValue] = useState(1);
  return (
    <>
      <h1>Counter Value is {value}</h1>
      <br />
      <button style={{
        backgroundColor: "red",
        padding: "20px"
      }} onClick={() => { newValue(value + 1) }}>Click To increase count</button>
    </>
  )
}

export default Test;


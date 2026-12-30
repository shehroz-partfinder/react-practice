import { useState, useEffect } from "react";

function Test() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = "Count: " + count;
  });

  return <button onClick={() => setCount(count + 1)}>Click: {count}</button>;
}

export default Test;
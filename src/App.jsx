import { memo, useEffect, useState, useMemo, useCallback } from "react";
import "./App.css";

// Child component using memo to prevent unnecessary re-renders
const ChildComponent = memo(function ChildComponent({ count, onCalculate }) {
  // This effect will only run when the component mounts/unmounts or when count changes
  // because the component is memoized and will only re-render when props change
  useEffect(() => {
    console.log("child:Rerender - Count changed:", count);
  }, [count]);

  // Calculate result based on the count prop
  const result = onCalculate(count);

  return (
    <div className="child">
      <h2>Child Component - Count: {count}</h2>
      <p>Calculated Result: {result}</p>
    </div>
  );
});



// parent component




function App() {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);

  // This effect runs on every render of the App component
  useEffect(() => {
    console.log("parent:Rerender");
  });

  // useMemo example: This will only recalculate when count changes
  const memoizedCalculation = useMemo(() => {
    console.log("useMemo: Recalculating...");
    return count * 2;
  }, [count]); // Dependency array - only recalculate when count changes


  
  // parent component ke child bhi child components b rerender hote uska
// tree datastructure and hieracry h

// solution- memoization technique
// memo function



  // useCallback example: Memoize the callback function to prevent unnecessary re-renders of ChildComponent
  const calculate = useCallback((num) => {
    console.log("Heavy calculation running...");
    // Simulate heavy calculation
    return num * 2;
  }, []); // Empty dependency array means this is created once

  return (
    <div className="parent">
      <h1>Parent Component</h1>
      <div className="controls">
        <button onClick={() => setCount(c => c + 1)}>Increment Count 1: {count}</button>
        <button onClick={() => setCount2(c => c + 1)}>Increment Count 2: {count2}</button>
      </div>
      
      {/* This will only re-render when count changes, not when count2 changes */}
      <ChildComponent count={count} onCalculate={calculate} />
      
      {/* useMemo example in action */}
      <div className="memo-example">
        <h3>useMemo Example</h3>
        <p>Count: {count}</p>
        <p>Memoized Calculation: {memoizedCalculation}</p>
        <p>This calculation is memoized and only updates when count changes.</p>
      </div>
    </div>
  );
}

export default App;
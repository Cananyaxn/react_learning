import { useState } from 'react';

type CounterProps = {
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
};

function Counter({
  count,
  onIncrement,
  onDecrement,
  onReset,
}: CounterProps) {
  return (
    <div id="counter">
      <h1>カウンター</h1>
      <p>現在のカウント： {count}</p>

      <button onClick={onIncrement}>+1</button>

      <button onClick={onDecrement}>-1</button>

      <button onClick={onReset}>Reset</button>
    </div>
  );
}


function App() {
  const [count, setCount] = useState<number>(0);

  return (
    <>
      <Counter
        count={count}
        onIncrement={() => setCount(count + 1)}
        onDecrement={() => {
          if (count > 0) {
            setCount(count - 1);
          }
        }}
        onReset={() => setCount(0)}
        />
    </>
  );
}

export default App;

import { useState } from 'react';

type TextInputProps = {
  text: string;
  onChangeText: (value: string) => void;
  onSubmit: () => void;
};

function TextInput({ text, onChangeText, onSubmit }: TextInputProps) {
  return (
    <div>
      <h2>テキスト入力</h2>

      <input
        type="text"
        value={text}
        onChange={(e) => onChangeText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSubmit();
          }
        }}
      />

      <button onClick={() => {onSubmit}}>
        判定
      </button>
    </div>  
  );
}


function App() {
  const [text, setText] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const answer = "react";

  const handleSubmit = () => {
    if (text === answer) {
      setMessage("correct");
    } else {
      setMessage("not correct");
    }
    setText("")
  }

  return (
    <>
        <TextInput
          text={text}
          onChangeText={setText}
          onSubmit={handleSubmit}
        />

        <p>文字数： {text.length}</p>
        <p>{message}</p>
    </>
  );
}

export default App;

import { useRef } from "react";

const InputUI = ({ letter, setLetter, verifyLetter }) => {
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    verifyLetter(letter);
    setLetter("");

    inputRef.current.focus();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="text-[#212121] flex flex-col justify-center items-center w-full h-30 text-6xl line-height-[1.5rem] font-bold rounded-full"
    >
      <label className="flex flex-col justify-center items-center gap-1">
        <span className="text-[#E6D3A7] text-sm">Write a letter below</span>
        <input
          className="text-center outline-0 bg-[#E6D3A7] rounded-full w-32 h-20"
          type="text"
          name="letter"
          maxLength="1"
          required
          onChange={(e) => setLetter(e.target.value)}
          value={letter}
          ref={inputRef}
          autoFocus={true}
        />
      </label>
    </form>
  );
};

export default InputUI;

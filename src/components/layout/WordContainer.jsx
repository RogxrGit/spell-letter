import BlankSquare from "../ui/BlankSquare";
import InputSquare from "../ui/InputSquare";

const WordContainer = ({ letters, guessedLetters }) => {
  return (
    <div className="flex flex-row gap-2 w-full justify-center">
      {letters.map((letter, index) =>
        guessedLetters.includes(letter) ? (
          <InputSquare key={index} letter={letter} />
        ) : (
          <BlankSquare key={index} />
        )
      )}
    </div>
  );
};

export default WordContainer;

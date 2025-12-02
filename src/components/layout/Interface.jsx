import Divider from "../ui/Divider";
import ScoreUI from "../ui/ScoreUI";
import Guess from "../ui/GuessUI";

const Interface = ({ scoreUI, guesses }) => {
  return (
    <div className="w-full flex flex-row justify-around items-center">
      <Divider height={"h-8"} />

      <div>
        Score:
        <ScoreUI score={scoreUI} />
      </div>
      <Divider height={"h-8"} />

      <div>
        Guesses:
        <Guess guesses={guesses} />
      </div>
      <Divider height={"h-8"} />
    </div>
  );
};

export default Interface;

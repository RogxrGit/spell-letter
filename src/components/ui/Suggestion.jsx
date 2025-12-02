const Suggestion = ({ tip }) => {
  return (
    <div className="flex justify-center items-center ">
      <span className="bg-[#59A985] rounded-2xl px-8 py-2 max-sm:text-lg text-2xl">
        {tip}
      </span>
    </div>
  );
};

export default Suggestion;

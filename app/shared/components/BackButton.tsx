const BackButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <button
      onClick={onClick}
      className="mb-6 px-4 py-2 bg-[#0C7779] rounded-lg hover:bg-[#096062] cursor-pointer"
    >
      ← Back
    </button>
  );
};

export default BackButton;

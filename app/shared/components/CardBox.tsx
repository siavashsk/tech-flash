type PracticeCardProps = {
  title: string;
  description: string;
  onClick: () => void;
};

const CardBox = ({ title, description, onClick }: PracticeCardProps) => {
  return (
    <div
      onClick={onClick}
      className="bg-[#0C7779] shadow-md rounded-xl p-6 cursor-pointer 
                 hover:shadow-xl transition-all duration-300 
                 hover:scale-105 border"
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-[#ECF4E8]">{description}</p>
    </div>
  );
};

export default CardBox;

import { FaPlus } from 'react-icons/fa';


interface SeeMoreButtonProps {
  onClick: () => void;
}

const SeeMoreButton: React.FC<SeeMoreButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center bg-blue-500 text-white font-bold py-2 px-4 rounded mt-4"
    >
      Voir plus
      <FaPlus className="ml-2" />
    </button>
  );
};

export default SeeMoreButton;

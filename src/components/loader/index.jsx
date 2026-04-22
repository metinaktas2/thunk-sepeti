import { FaSpinner } from "react-icons/fa";

const Loader = ({ desings }) => {
  return (
    <div className={`flex items-center justify-center my-20 ${desings}`}>
      <FaSpinner className="animate-spin text-red-500 text-xl" />
    </div>
  );
};

export default Loader;

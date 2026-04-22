import { BsBasket } from "react-icons/bs";
import { IoRestaurant } from "react-icons/io5";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Header = () => {
  const { data } = useSelector((store) => store.restaurantReducer);
  const { basket } = useSelector((store) => store.basketReducer);

  //sepetteki ürünlerin amount değerlerini topla
  const totalAmount = basket?.reduce((total, item) => total + item.amount, 0);

  return (
    <header className="shadow">
      <div className="container flex justify-between items-center">
        <Link
          to="/"
          className="text-red-600 font-extrabold text-3xl md:text-4xl tracking-wider drop-shadow-lg font-baloo hover:text-red-500 transition-colors duration-300"
        >
          Thunk Sepeti
        </Link>

        <div className="flex gap-5">
          <Link to="/" className="flex items-center gap-1 hover:underline">
            Yakınınızda {data ? data.length : 0}{" "}
            <IoRestaurant className="text-red-500" />
            <span className="max-md:hidden">restoran var</span>
          </Link>

          <Link
            to="/cart"
            className="px-3 py-2 hover:bg-red-100 transition flex items-center rounded-full gap-2"
          >
            <BsBasket />
            <span>{totalAmount}</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;

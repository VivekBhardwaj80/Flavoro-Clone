import React, { useState } from "react";
import { IoCloseSharp } from "react-icons/io5";
import { useSelector } from "react-redux";
import Cart from "../cart/Cart";
import { IoIosCart } from "react-icons/io";
import { useNavigate } from "react-router";

const CartBox = () => {
  const [activeCart, setActiveState] = useState(false);
  const navigate =useNavigate()

  const cartItems = useSelector((state) => state.cart.cart);

  const totalQty = cartItems.reduce((totalQty, item) => totalQty + item.qty, 0);
  const totalPrice = cartItems.reduce(
    (totalPrice, item) => totalQty * item.price,
    0
  );


  return (
    <>
      <div
        className={`m-2 cart absolute top-0 right-0 fixed w-[90vw] lg:w-[20vw] bg-white h-[100vh] rounded-lg p-3 ${
          activeCart ? "translate-x-0" : "translate-x-full"
        } transition-all duration-500 z-50`}
      >
        <div className="head flex items-center justify-between mb-3">
          <h1 className="text-xl text-black font-bold">My Order</h1>
          <IoCloseSharp
            onClick={() => setActiveState(!activeCart)}
            className="text-3xl cursor-pointer border-2 border-gray text-gray-600 font-bold rounded-lg p-1 hover:text-black hover:border-black-800"
          />
        </div>
        {cartItems.length > 0 ? (
          cartItems.map((food) => {
            return (
              <Cart
                key={food.id}
                id={food.id}
                name={food.name}
                img={food.img}
                price={food.price}
                qty={food.qty}
              />
            );
          })
        ) : (
          <h2 className=" text-xl font-bold text-gray-900 text-center">
            Your cart is Empty
          </h2>
        )}

        <div className="absolute bottom-5">
          <h3 className="text-xl font-bold text-gray-600">
            Items : {totalQty}
          </h3>
          <h1 className="text-xl font-bold text-gray-600">
            Total Amount : ₹{totalPrice}
          </h1>
          <button onClick={()=>navigate("/success")} className="bg-blue-600 p-2 w-[80vw] lg:w-[18vw] p-1 rounded-lg text-lg cursor-pointer m-auto hover:text-black">
            Checkout
          </button>
        </div>
      </div>
      <IoIosCart
        onClick={() => setActiveState(true)}
        className={`bg-orange-800 rounded-full p-2 text-4xl absolute right-3 bottom-5 lg:bottom-10 lg:right-17 lg:text-5xl lg:p-3 fixed cursor-pointer hover:text-6xl transition-all duration-500 ease-out ${
          totalQty > 0 ? "animate-bounce delay-500 transition-all" : ""
        } `}
      />
    </>
  );
};

export default CartBox;

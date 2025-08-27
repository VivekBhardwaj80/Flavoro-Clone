import React from "react";
import { FaStar } from "react-icons/fa6";
import { useDispatch } from "react-redux";
import { addToCart } from "../Slice/CartSlice";

const FoodCard = ({ id, img, name, price, desc, rating, handelToast }) => {

  const dispatch = useDispatch();
  return (
    <>
      <div className="main bg-white border-2 w-[220px] flex flex-col rounded-lg mt-6 p-2">
        <img src={img} className="w-[200px] h-[200px] rounded-lg" />
        <div className="flex justify-between">
          <h2 className="text-black font-bold" >{name}</h2>
          <span className="text-black font-bold">₹{price}</span>
        </div> 
        <div className="text-black">{desc.slice(0, 20)}...</div>
        <div className="ratin-add flex text-center justify-between text-center">
          <div className="rating flex items-center text-black font-bold">
            <FaStar style={{ color: "yellow" }} />{" "}
            <div className="pl-1">{rating}</div>
          </div>
          <button
            onClick={() => {
              dispatch(addToCart({ id, name, price, rating, img, qty: 1 }));
              handelToast(name);
            }}
            className="text-lg bg-orange-500 border-2 p-1 rounded-lg hover:bg-gray-500 cursor-pointer"
          >
            add to cart
          </button>
        </div>
      </div>
    </>
  );
};

export default FoodCard;

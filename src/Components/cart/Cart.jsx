import React from "react";
import { MdDelete } from "react-icons/md";
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
import { useDispatch } from "react-redux";
import { removeFromCart, incrementQty, decrementQty } from "../Slice/CartSlice";
import toast, { Toaster } from "react-hot-toast";

const Cart = ({ id, name, price, img, qty }) => {
  const dispatch = useDispatch();

  return (
    <>
      <div className="flex gap-2 mb-3 shadow-md p-3 rounded-lg bg-white">
        <div>
          <img
            src={img}
            alt="Image"
            className="w-[60px] h-[50px] rounded-lg "
          />
        </div>
        <div className="flex flex-col w-full items-center leading-6 text-black ">
          <div className="flex w-full justify-between">
            <h2>{name}</h2>
            <MdDelete
              onClick={() => {
                dispatch(removeFromCart({ id, name, img, price, qty }));
                toast(`${name} Removed!`, {
                  icon: "👋",
                });
              }}
              className="text-xl hover:cursor-pointer "
            />
          </div>
          <div className="flex w-full justify-between">
            <h3>₹{price}</h3>
            <div className="flex justify-between  w-[70px] items-center">
              <FaMinus
                onClick={() =>
                  qty > 1 ? dispatch(decrementQty({ id })) : (qty = 0)
                }
                className="text-2xl p-1 border-1 rounded-lg hover:text-white hover:bg-blue-900 cursor-pointer"
              />
              <p className="mx-1">{qty}</p>
              <FaPlus
                onClick={() => qty > dispatch(incrementQty({ id }))}
                className="text-2xl p-1 border-1 rounded-lg hover:text-white hover:bg-blue-900 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;

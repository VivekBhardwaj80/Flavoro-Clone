import React from "react";
import { useDispatch } from "react-redux";
import { setSearch } from "./Slice/SearchSlice";

const Navbar = () => {
  const dispatch = useDispatch()
  return (
    <>
      <nav className="navbar flex flex-col lg:flex-row justify-between items-center font-semibold">
        <div className="left">
            <h1 className="text-gray-800">{new Date().toUTCString().slice(0, 16)}</h1>
            <h3 className="text-3xl font-bold">Flavoro - Clone</h3>
        </div>
        <div className="right bg-white-300">
            <input onChange={(evt)=>dispatch(setSearch(evt.target.value))} type="search" placeholder="Enter Your Fav. Dis" name="search" autoComplete="off"  className="  p-3  border-2 rounded-lg outline-none text-lg" />
        </div>
      </nav>
    </>
  );
};

export default Navbar;

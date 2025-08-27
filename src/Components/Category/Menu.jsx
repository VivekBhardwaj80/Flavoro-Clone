import React, { useEffect, useState } from "react";
import FoodData from "../Like_Api_Data/FoodData";
import { useDispatch, useSelector } from "react-redux";
import { setCategory } from "../Slice/CategorySlice";

const Menu = () => {
  const [categories, setCategories] = useState([]);
  const dispatch = useDispatch();
  const selectedCategory = useSelector((state) => state.category.category);

  useEffect(() => {
    const uniqueCategory = [...new Set(FoodData.map((food) => food.category))];
    setCategories(uniqueCategory);
  }, []);

  return (
    <>
      <div className="heading text-xl font-bold my-4">Find the best food</div>
      <div className="mx-5 flex gap-2 overflow-x-scroll scroll-smooth lg:overflow-hidden">
        <button
          onClick={() => dispatch(setCategory("All"))}
          className={`px-2 py-2 bg-black border-2 hover:bg-orange-800 rounded-lg ${
            selectedCategory === "All" && "bg-orange-900"
          }`}
        >
          All
        </button>

        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => dispatch(setCategory(category))}
            className={`px-2 py-2 bg-black border-2 hover:bg-orange-800 rounded-lg ${
              selectedCategory === category && "bg-orange-900"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </>
  );
};

export default Menu;

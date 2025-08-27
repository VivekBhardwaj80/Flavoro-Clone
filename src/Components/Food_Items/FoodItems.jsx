import React from "react";
import FoodData from "../Like_Api_Data/FoodData.js";
import FoodCard from "../foodCard/FoodCard";
import toast, { Toaster } from "react-hot-toast";
import { useSelector } from "react-redux";


const FoodItems = () => {
  const category = useSelector((state)=>state.category.category)
  const handelToast = (name) => toast.success(`Added ${name} `);
  const search = useSelector((state)=>state.search.search)
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="flex flex-wrap gap-10 justify-center">
        {
          FoodData.filter((food)=>{
            if(category === "All"){
              return food.name.toLowerCase().includes(search.toLowerCase());}
            else{
              return category=== food.category && food.name.toLowerCase().includes(search.toLowerCase())
            }
          }).map((food)=>(
            <FoodCard
              key={food.id}
              id={food.id}
              name={food.name}
              desc={food.desc}
              rating={food.rating}
              img={food.img}
              price={food.price}
              handelToast={handelToast}
            />

          ))
        }


        {/* {FoodData.map((food) => {
          return ( 
            // 
          );
        })} */}
      </div>
    </>
  );
};

export default FoodItems;

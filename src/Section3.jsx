import React from "react";

const Section3 = () => {
  return (
    <div className="h-[50vh] w-[100vw]  bg-[#EDEBE9] relative">
      <h1 className="text-2xl font-bold  relative left-30 top-8">
        Barista Recommends
      </h1>
      <div className="flex absolute ">
        <div className="absolute  h-[25vh] w-[25vw] bg-[white] rounded-2xl left-30 top-15">
          <img
            src="/Bestseller.webp"
            alt=""
            className="h-[20vh] w-[10vw] p-5 rounded-4xl"
          />
          <p className="pl-6 font-bold">₹ 420.00</p>
        </div>
        <ul className="text-[15px] relative left-70 top-25">
          <li>
            <img src="/veg.svg" alt="" />
          </li>
          <li className="font-bold">
            Java Chip <br /> Frappuccino
          </li>
          <li className="text-[10px]">Tall(345 ml) 392 kcal</li>
        </ul>
        <button className="absolute left-96 top-45 w-[100px] border-2 rounded-2xl p-1 bg-[#00754A] text-[white] font-medium text-[15px]">
          Add Items
        </button>
      </div>
      <div className="flex justify-end pr-30 text-[#00754A] font-medium gap-8">
        <button>View Menu</button>
        <img
          src="/greyleafright.svg"
          alt=""
          className="h-[70px] absolute right-5 top-0"
        />
      </div>
    </div>
    
  );
};

export default Section3;

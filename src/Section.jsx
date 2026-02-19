import React from "react";

const Section = () => {
  return (
    <div className="h-[45vh] w-[100vw] bg-[#FFFFFF] overflow-x-hidden">
      <div className="flex justify-center items-center ">
        <img
          src="/Refreshers_dashboard_02_1_86726dda31.png"
          alt=""
          className="h-[30vh] w-[80vw] mt-13 rounded-2xl relative l-[100] r-[200]"
        />
        <ul className="absolute left-80">
          <li className="pt-5">All New</li>
          <li className="pt-5 text-2xl font-bold">Starbucks refresher</li>
          <li className="pt-5">
            Beat the heat with your bestie, Refreshers now available in Lychee
            Raspberry and Kiwi Calamansi flavours
          </li>
        </ul>
        <button className="absolute right-55 bottom-87 border-2 rounded-3xl p-[9px] w-[175px] text-[white] bg-[#00754A] border-[#00754A]">Order Now</button>
        <div><img src="/Refreshers_dashboard_03_1_10aa41bbca.png" alt="" className="h-[200px] w-[100px] absolute left-40 bottom-80"/></div>
      </div>
    </div>
  );
};

export default Section;

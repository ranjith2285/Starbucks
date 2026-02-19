import React from "react";

const Section4 = () => {
  return (
    <>
      <div className="h-[5vh] w-full bg-white"></div>

      <div className="h-[70vh] w-full bg-[#EDEBE9] flex flex-col items-center">
        <div className="h-[15vh] w-[85vw] bg-[#EDEBE9] flex justify-between items-center px-6">
          <p className="font-bold text-2xl">
            Learn more about the world of coffee!
          </p>
          <p className="text-[#00754A] font-medium cursor-pointer">
            Discover More
          </p>
        </div>

        <div className="h-[50vh] w-[100vw] bg-[#EDEBE9] relative flex justify-center">
          <img
            src="/ICW_Live_Event_Day5_41f11ca3d2.jpg"
            alt=""
            className="h-[45vh] w-[80vw] rounded-2xl hover:brightness-50 object-cover duration-500 "
          />
          <ul className="absolute text-[white] left-50 bottom-35">
            <li className="font-bold text-3xl">
              Art & Science Of Coffee Brewing
            </li>
            <li className="">
              Master the perfect brew with Starbucks! Learn the art and science
              of coffee brewing.
            </li>
          </ul>
          <button className="absolute left-50 bottom-20 font-medium border-2 bg-[white] rounded-2xl p-1 w-[200px] border-[white]">
            Learn more
          </button>
        </div>
      </div>
      <div className="h-[20vh] w-[100vw] bg-[white]"></div>
    </>
  );
};

export default Section4;

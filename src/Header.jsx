import React from "react";


const Header = () => {
  return (
    <div className="h-[10vh] w-[100vw] bg-[#FFFFFF] border-b-[3px]  border-b-[#EDEBE9]">
      <nav className="h-[10vh] w-[100vw] bg-[#FFFFFF] border-b-[3px] border-b-[#EDEBE9] ">
        <div className="h-[10vh] w-[80vw] bg-[#FFFFFF]  ml-30 flex border-b border-b-[#EDEBE9]">
          <aside className="h-[10vh] w-[40vw] bg-[#FFFFFF] border-b-[3px] border-b-[#EDEBE9]">
            <ul className="flex justify-between items-center pt-[15px] ">
              <li>
                <img src="/logo.png" alt="" className="h-[40px]" />
              </li>
              <li className="border-b p-[5px] font-bold text-[#00754A]">Home</li>
              <li>Gift</li>
              <li>Order</li>
              <li>Pay</li>
              <li>Store</li>
            </ul>
          </aside>
          <aside className="h-[10vh] w-[60vw] bg-[#FFFFFF] flex items-center justify-end gap-20 border-b-[3px] border-b-[#EDEBE9]">
            <div className="w-[300px] flex justify-center items-center ">
                <div className="w-[260px] h-[20px] flex items-center border-1 rounded-2xl p-[15px] text-sm border-[#EDEBE9] ">
                <img src="/search.svg" alt="" />
                <input
                  type="text"
                  name=""
                  id=""
                  placeholder="Looking for something specific ?"
                  className="w-[230px] pl-1"
                />
              </div>
            </div>
            <div className="flex justify-end items-center">
              <img src="/account_thin.svg" alt="" />
            </div>
          </aside>
        </div>
      </nav>
      
    </div>
  );
};

export default Header;

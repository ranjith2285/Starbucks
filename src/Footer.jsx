import React from "react";

const Footer = () => {
  return (
    <div className="h-[90vh] w-[100vw] bg-[#0E382C] flex justify-center">
      <div className="h-[80vh] w-[85vw] bg-[#0E382C] border-b-1 border-b-[white]">
        <div className="flex justify-between pt-2 text-[white]">
          <ul>
            <li>
              {" "}
              <img src="/logo.png" alt="" className="mt-3" />
            </li>
          </ul>

          <ul className="flex flex-col pt-2  space-y-6 text-[15px]">
            <li className="font-bold text-[20px]">About Us</li>
            <li>Our Heritage</li>
            <li>Coffeehouse</li>
            <li>Our Company</li>
          </ul>
          <ul className="flex flex-col pt-2  space-y-6 text-[15px]">
            <li className="font-bold text-[20px]">Responsibility</li>
            <li>Diversity</li>
            <li>Community</li>
            <li>Ethical Sourcing</li>
            <li>Environmental Stewardship</li>
            <li>Learn More</li>
          </ul>
          <ul className="flex flex-col pt-2  space-y-6 text-[15px]">
            <li className="font-bold text-[20px]">Quick Links</li>
            <li>Privacy Policy</li>
            <li>FAQs</li>
            <li>Customer Service</li>
            <li>Delivery</li>
            <li>
              Loyalty Program Terms and <br />
              Conditions
            </li>
            <li>Beverage Subscription</li>
            <li>
              Starbucks India Mobile App <br />
              Terms of Use
            </li>
            <li>
              Special Discount 25% Off <br /> Offer
            </li>
          </ul>
          <ul className="">
            <li className="font-bold text-[20px] pt-2 ">SOCIAL MEDIA</li>
            <li className="flex justify-between p-3">
              <img src="/instagram.svg" alt="" />
              <img src="/facebook.svg" alt="" />
              <img src="/twitter.svg" alt="" />
            </li>
          </ul>
          <ul className="pt-2">
            <li>
              <img src="/appstoreiOS.png" alt="" />
            </li>
            <li className="pt-4">
              <img src="/appstoreAndroid.png" alt="" />
            </li>
          </ul>
        </div>
      </div>
      
    
    </div>
  );
};

export default Footer;

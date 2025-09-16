"use client";
import { useState } from "react";
import Drawer from "./drawer";
import  links  from "../data-sources/links";
export default function Navbar() {
  const [drawer, setDrawer] = useState(false);
  function openDrawer() {
    setDrawer(true);
  }
  function closeDrawer() {
    setDrawer(false);
  }

 

  return (
    <nav className="w-full  ">
      <div>
        <div className="px-14 py-2 bg-orange-50 ">
          <div className="lg:flex justify-between hidden">
            <img className="w-6 " src="/icons8-air-jordan-50 (1).png" />
            <img />
            <ul className="flex gap-2 items-center text-sm">
              {links.map((link, id) => (
                <div className="flex items-center gap-2 text-sm" key={id}>
                  <li>
                    <a href={link.path} className="hover:text-black/60">
                      {link.name}
                    </a>
                  </li>
                  <div className="border border-black/30 h-[16]" />
                </div>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-8 md:px-14   flex py-2 items-center justify-between ">
          <img className="w-10 mr-20" src="/nike.png" />

          <ul className="text-sm hidden lg:flex font-bold  gap-4  ">
            <li className="group">
              <a className="hover:border-b-2 p-1">New</a>
              <div className="hidden  group-hover:flex  py-4 bg-white shadow-2xl z-80 w-full h-80 fixed top-20 left-0 ">
                <p className="font-bold text-4xl">This is a content</p>
              </div>
            </li>

            <li className="group">
              <a className="hover:border-b-2 p-1">Men</a>
              <div className="hidden group-hover:flex bg-white shadow-2xl z-80 w-full h-80 fixed top-20 left-0 "></div>
            </li>

            <li className="group">
              <a className="hover:border-b-2 p-1">Women</a>
              <div className="hidden group-hover:flex bg-white shadow-2xl z-80 w-full h-80 fixed top-20 left-0 "></div>
            </li>

            <li className="group">
              <a className="hover:border-b-2 p-1">Kids</a>
              <div className="hidden group-hover:flex bg-white shadow-2xl z-80 w-full h-80 fixed top-20 left-0 "></div>
            </li>

            <li className="group">
              <a className="hover:border-b-2 p-1">Jordan</a>
              <div className="hidden group-hover:flex bg-white shadow-2xl z-80 w-full h-80 fixed top-20 left-0 "></div>
            </li>

            <li className="group">
              <a className="hover:border-b-2 p-1">Sport</a>
              <div className="hidden group-hover:flex bg-white shadow-2xl z-80 w-full h-80 fixed top-20 left-0 "></div>
            </li>
          </ul>
          <div className="flex items-center gap-2 ">
            <div className="bg-orange-100 hidden py-2 px-4 rounded-full md:flex items-center gap-2">
              <img src="/icons8-search-48.png" className="w-4" />
              <input placeholder="Search" className="outline-none " />
            </div>
            <a>
              <img className="w-4" src="/love.png" />
            </a>
            <a>
              <img className="w-4" src="/icons8-shopping-bag-32.png" />
            </a>
            <button onClick={openDrawer} className="text-4xl lg:hidden">
              =
            </button>
          </div>
        </div>
      </div>
      {drawer && <Drawer close={closeDrawer} />}
    </nav>
  );
}

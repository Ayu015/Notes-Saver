
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const ViewPaste = () => {

    const {id}= useParams();
    const allPaste = useSelector((state)=> state.paste.pastes );

    const paste = allPaste.filter((p)=> p.id === id)[0];
    console.log("final paste", paste);


  return (
    <div>
      <div className="place-content-between mt-5">
        <label htmlFor="title "> Enter Your Title: </label>
        <input
          type="text"
          id="title"
          className="border  w-[55%] hover:cursor-text  p-3 m-6 rounded-2xl"
          disabled
          placeholder="Enter title here"
          value={paste.title}
        //   onChange={(e) => setTitle(e.target.value)}
        />{" "}
        
      </div>
      <div>
        <textarea
          onChange={(e) => setValue(e.target.value)}
          className="border p-2  mt-5 w-[88%]  rounded-2xl min-w-30"
          name=""
          id=""
          value={paste.content}
        disabled
          placeholder="Please enter content"
          rows={20}
        />
      </div>
    </div>
  );
};

export default ViewPaste;

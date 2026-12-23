import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const HomePage = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchparams, setsearchParams] = useSearchParams();

  const pasteId = searchparams.get("pasteId");
  const allPastes = useSelector ((state) => state.paste.pastes)

  const dispatch = useDispatch();

  useEffect(()=>{
        if(pasteId){
            const paste = allPastes.find((p) =>p.id === pasteId);
            setTitle(paste.title);
            setValue(paste.content);
        }
        
    },[pasteId])

  function onClickButton() {
    const paste = {
      title: title,
      content: value,
      id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    

    if (pasteId) {
      //update
      dispatch(updateToPastes(paste));
    } else {
      //create
      dispatch(addToPastes(paste));
    }

    //after creation or updation
    setTitle("");
    setValue("");
    setsearchParams({});
  }

  return (
    <div>
      <div className="place-content-between mt-5">
        <label htmlFor="title "> Enter Your Title: </label>
        <input
          type="text"
          id="title"
          className="border hover:cursor-text w-[55%] hover:border-2 p-3 m-6 rounded-2xl"
          placeholder="Enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />{" "}
        <button
          onClick={ onClickButton }
          className="border rounded-2xl p-2 hover:bg-gray-400 hover:cursor-grab hover:text-white"
        >
          {pasteId ? "Update paste" : "Create Paste"}
        </button>
      </div>
      <div>
        <textarea
          onChange={(e) => setValue(e.target.value)}
          className="border p-2  mt-5 w-[88%]  rounded-2xl min-w-30"
          name=""
          id=""
          value={value}
          placeholder="Please enter content"
          rows={20}
        />
      </div>
    </div>
  );
};

export default HomePage;

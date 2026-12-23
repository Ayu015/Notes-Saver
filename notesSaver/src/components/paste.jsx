import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  // console.log(pastes);

  const [searchitem, setSearchItem] = useState("");

  const dispatch = useDispatch();

  const filteredData = pastes.filter((Paste) =>
    Paste.title.toLowerCase().includes(searchitem.toLowerCase()),
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }


  return (
    <div>
      <div className="mt-8">
        <label className="pr-3.5" htmlFor="searchItem">
          Search item :
        </label>
        <input
          id="searchItem"
          className=" rounded-2xl border p-2.5 pl-8 min-w-[600px] mb-15"
          type="text"
          placeholder="Enter title"
          value={searchitem}
          onChange={(e) => setSearchItem(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-5">
        {filteredData.length > 0 &&
          filteredData.map((paste) => (
            <div className="border" key={paste.id}>
              <div>{paste.title}</div>
              <div>{paste.content}</div>

              <div className="flex flex-row gap-4 place-content-evenly mt-4">
                <button 
                className="border rounded-sm w-10"
                >
                    <Link to={`/?pasteId=${paste.id}`}>Edit</Link>
                </button>
                <button 
                className="border rounded-sm w-10"
                >
                    <Link to={`/pastes/${paste.id}`} >View</Link>
                </button>
                <button
                  className="border rounded-sm w-15"
                  onClick={() => handleDelete(paste?.id)}
                >
                  Delete
                </button>
                <button
                  className="border rounded-sm w-10"
                  onClick={() => {
                    navigator.clipboard.writeText(paste.content);
                    toast.success("copied to clipboard");
                  }}
                >
                  Copy
                </button>
                <button className="border rounded-sm w-12">Share</button>
              </div>
              <div className="mt-4">{paste.createdAt}</div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Paste;

import { useState } from "react";
import { Copy, Plus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const HomePage = () => {
  const [searchparams, setsearchParams] = useSearchParams();
  const pasteId = searchparams.get("pasteId");
  const allPastes = useSelector((state) => state.paste.pastes);
  const selectedPaste = allPastes.find((paste) => paste.id === pasteId);
  const [title, setTitle] = useState(() => selectedPaste?.title ?? "");
  const [value, setValue] = useState(() => selectedPaste?.content ?? "");
  const dispatch = useDispatch();

  function onClickButton() {
    if (!title.trim() || !value.trim()) {
      toast.error("Please enter both a title and content");
      return;
    }

    const paste = {
      title: title.trim(),
      content: value.trim(),
      id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }

    setTitle("");
    setValue("");
    setsearchParams({});
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      toast.success("Content copied to clipboard");
    } catch {
      toast.error("Unable to copy content");
    }
  }

  function handleCreateNew() {
    setTitle("");
    setValue("");
    setsearchParams({});
  }

  return (
    <main className="min-h-[calc(100svh-64px)] bg-white px-4 pb-10 pt-6 dark:bg-slate-950 sm:px-6 lg:px-8 lg:pb-12 lg:pt-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="sr-only" htmlFor="title">Paste title</label>
          <input
            type="text"
            id="title"
            className="h-11 min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-950"
            placeholder="Enter your title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            type="button"
            onClick={onClickButton}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100 dark:bg-blue-500 dark:hover:bg-blue-400 dark:focus:ring-blue-950"
          >
            {!pasteId && <Plus size={17} aria-hidden="true" />}
            {pasteId ? "Update My Paste" : "Create My Paste"}
          </button>
          {pasteId && (
            <button
              type="button"
              onClick={handleCreateNew}
              aria-label="Create a new paste"
              title="Create a new paste"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-blue-600 text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100 dark:bg-blue-500 dark:hover:bg-blue-400 dark:focus:ring-blue-950"
            >
              <Plus size={20} aria-hidden="true" />
            </button>
          )}
        </div>

        <section className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          <div className="flex h-10 items-center justify-between border-b border-slate-200 bg-slate-50 px-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy paste content"
              title="Copy content"
              className="rounded p-1 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 dark:focus:ring-blue-900"
            >
              <Copy size={19} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
          <label className="sr-only" htmlFor="content">Paste content</label>
          <textarea
            onChange={(e) => setValue(e.target.value)}
            className="min-h-[31rem] w-full resize-y border-0 bg-white p-4 text-base leading-7 text-slate-800 outline-none placeholder:text-slate-400 focus:ring-0 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            id="content"
            value={value}
            placeholder="Write Your Content Here...."
          />
        </section>
      </div>
    </main>
  );
};

export default HomePage;

import { CalendarDays, Copy, Eye, Pencil, Search, Share2, Trash2 } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { removeFromPastes } from "../redux/pasteSlice";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchitem, setSearchItem] = useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchitem.toLowerCase()),
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  async function handleCopy(content) {
    try {
      await navigator.clipboard.writeText(content);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Unable to copy this paste");
    }
  }

  async function handleShare(paste) {
    const shareUrl = `${window.location.origin}/pastes/${paste.id}`;
    const shareData = {
      title: paste.title,
      text: `${paste.title}\n\n${paste.content}`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        toast.success("Paste shared");
        return;
      }

      await navigator.clipboard.writeText(`${shareData.text}\n\n${shareData.url}`);
      toast.success("Sharing link copied to clipboard");
    } catch (error) {
      if (error.name !== "AbortError") {
        toast.error("Unable to share this paste");
      }
    }
  }

  function formattedDate(date) {
    const parsedDate = new Date(date);

    return Number.isNaN(parsedDate.getTime())
      ? "No date available"
      : new Intl.DateTimeFormat("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }).format(parsedDate);
  }

  function getPreview(content) {
    const normalizedContent = content.replace(/\s+/g, " ").trim();
    const previewLimit = 160;

    return normalizedContent.length > previewLimit
      ? `${normalizedContent.slice(0, previewLimit)}...`
      : normalizedContent;
  }

  const actionButtonClass =
    "inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 transition hover:border-slate-500 hover:bg-slate-50 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-200";

  return (
    <main className="min-h-[calc(100svh-64px)] bg-white px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="relative mb-4">
          <label className="sr-only" htmlFor="searchItem">Search pastes</label>
          <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            id="searchItem"
            className="h-13 w-full rounded-md border border-slate-300 bg-white py-3 pl-11 pr-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            type="search"
            placeholder="Search paste here..."
            value={searchitem}
            onChange={(e) => setSearchItem(e.target.value)}
          />
        </div>

        <section className="overflow-hidden rounded-md border border-slate-300 bg-white">
          <header className="border-b border-slate-300 px-5 py-5 sm:px-6">
            <h1 className="m-0 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">All Pastes</h1>
          </header>

          <div className="space-y-6 p-5 sm:p-6">
            {filteredData.length ? (
              filteredData.map((paste) => (
                <article key={paste.id} className="grid gap-5 rounded-md border border-slate-300 px-5 py-5 sm:px-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                  <div className="min-w-0">
                    <h2 className="m-0 truncate text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                      {paste.title || "Untitled paste"}
                    </h2>
                    <p className="mt-3 text-base leading-6 text-slate-600">
                      {paste.content ? getPreview(paste.content) : "No content yet"}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-4 md:items-end">
                    <div className="flex flex-wrap gap-2">
                      <Link to={`/?pasteId=${paste.id}`} className={actionButtonClass} aria-label={`Edit ${paste.title || "paste"}`} title="Edit">
                        <Pencil size={20} strokeWidth={1.8} aria-hidden="true" />
                      </Link>
                      <button type="button" onClick={() => handleDelete(paste.id)} className={actionButtonClass} aria-label={`Delete ${paste.title || "paste"}`} title="Delete">
                        <Trash2 size={20} strokeWidth={1.8} aria-hidden="true" />
                      </button>
                      <Link to={`/pastes/${paste.id}`} className={actionButtonClass} aria-label={`View ${paste.title || "paste"}`} title="View">
                        <Eye size={21} strokeWidth={1.8} aria-hidden="true" />
                      </Link>
                      <button type="button" onClick={() => handleCopy(paste.content)} className={actionButtonClass} aria-label={`Copy ${paste.title || "paste"}`} title="Copy">
                        <Copy size={20} strokeWidth={1.8} aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => handleShare(paste)} className={actionButtonClass} aria-label={`Share ${paste.title || "paste"}`} title="Share">
                        <Share2 size={20} strokeWidth={1.8} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="flex items-center gap-2 text-sm font-medium text-slate-700 sm:text-base">
                      <CalendarDays size={20} strokeWidth={1.8} aria-hidden="true" />
                      {formattedDate(paste.createdAt)}
                    </p>
                  </div>
                </article>
              ))
            ) : (
              <div className="rounded-md border border-dashed border-slate-300 px-6 py-14 text-center">
                <p className="text-lg font-semibold text-slate-700">No pastes found</p>
                <p className="mt-2 text-sm text-slate-500">Create a paste or try a different search term.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Paste;

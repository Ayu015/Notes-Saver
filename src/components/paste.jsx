import { CalendarDays, Copy, Eye, Heart, Pencil, Search, Share2, Trash2 } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { removeFromPastes, toggleFavorite } from "../redux/pasteSlice";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchitem, setSearchItem] = useState("");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const dispatch = useDispatch();

  const filteredData = pastes
    .filter((paste) => paste.title.toLowerCase().includes(searchitem.toLowerCase()))
    .filter((paste) => !favoritesOnly || paste.isFavorite)
    .sort((firstPaste, secondPaste) => Number(secondPaste.isFavorite) - Number(firstPaste.isFavorite));
  const favoriteCount = pastes.filter((paste) => paste.isFavorite).length;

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
    "inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 transition hover:border-slate-500 hover:bg-slate-50 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:bg-slate-800 dark:hover:text-white dark:focus:ring-blue-900";

  return (
    <main
      className="min-h-[calc(100svh-64px)] bg-white px-4 pb-12 dark:bg-slate-950 sm:px-6 lg:px-8 lg:pb-16"
      style={{ paddingTop: "1.5rem" }}
    >
      <div className="mx-auto max-w-7xl ">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="searchItem"
              className="h-13 w-full rounded-md border border-slate-300 bg-white py-2 pl-11 pr-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-950"
              type="search"
              placeholder="Search paste here..."
              value={searchitem}
              onChange={(e) => setSearchItem(e.target.value)}
            />
          </div>
          <button
            type="button"
            onClick={() => setFavoritesOnly((currentFilter) => !currentFilter)}
            aria-pressed={favoritesOnly}
            className={`inline-flex h-13 items-center justify-center gap-2 rounded-md border px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 ${
              favoritesOnly
                ? "border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            }`}
          >
            <Heart size={18} className={favoritesOnly ? "fill-current" : ""} aria-hidden="true" />
            Favorites{favoriteCount ? ` (${favoriteCount})` : ""}
          </button>
        </div>

        <section className="overflow-hidden rounded-md border border-slate-300 bg-white dark:border-slate-800 dark:bg-slate-900">
          <header className="border-b border-slate-300 px-5 py-5 dark:border-slate-800 sm:px-6">
            <h1 className="m-0 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">{favoritesOnly ? "Favorite Pastes" : "All Pastes"}</h1>
          </header>

          <div className="space-y-6 p-5 sm:p-6">
            {filteredData.length ? (
              filteredData.map((paste) => (
                <article key={paste.id} className="grid gap-5 rounded-md border border-slate-300 px-5 py-5 dark:border-slate-700 sm:px-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                  <div className="min-w-0">
                    <h2 className="m-0 truncate text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                      {paste.title || "Untitled paste"}
                    </h2>
                    <p className="mt-3 text-base leading-6 text-slate-600 dark:text-slate-300">
                      {paste.content ? getPreview(paste.content) : "No content yet"}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-4 md:items-end">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => dispatch(toggleFavorite(paste.id))}
                        className={`${actionButtonClass} ${paste.isFavorite ? "border-rose-200 bg-rose-50 text-rose-500 hover:border-rose-300 hover:bg-rose-100 hover:text-rose-600 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950" : ""}`}
                        aria-label={`${paste.isFavorite ? "Remove" : "Add"} ${paste.title || "paste"} ${paste.isFavorite ? "from" : "to"} favorites`}
                        aria-pressed={Boolean(paste.isFavorite)}
                        title={paste.isFavorite ? "Remove from favorites" : "Add to favorites"}
                      >
                        <Heart size={20} className={paste.isFavorite ? "fill-current" : ""} strokeWidth={1.8} aria-hidden="true" />
                      </button>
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
                    <p className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 sm:text-base">
                      <CalendarDays size={20} strokeWidth={1.8} aria-hidden="true" />
                      {formattedDate(paste.createdAt)}
                    </p>
                  </div>
                </article>
              ))
            ) : (
              <div className="rounded-md border border-dashed border-slate-300 px-6 py-14 text-center dark:border-slate-700">
                <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">No pastes found</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Create a paste or try a different search term.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Paste;

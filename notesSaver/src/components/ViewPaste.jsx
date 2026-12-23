import { ArrowLeft, CalendarDays, Heart } from "lucide-react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

const ViewPaste = () => {
  const { id } = useParams();
  const paste = useSelector((state) => state.paste.pastes.find((item) => item.id === id));

  if (!paste) {
    return (
      <main className="flex min-h-[calc(100svh-64px)] items-center justify-center bg-white px-4 py-12 dark:bg-slate-950">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold text-slate-950 dark:text-white">Paste not found</h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">This paste may have been deleted.</p>
          <Link to="/pastes" className="mt-6 inline-flex rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400">
            Back to pastes
          </Link>
        </div>
      </main>
    );
  }

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(paste.createdAt));

  return (
    <main className="min-h-[calc(100svh-64px)] bg-white px-4 py-6 dark:bg-slate-950 sm:px-6 sm:py-8 lg:px-8">
      <article className="mx-auto max-w-5xl rounded-md border border-slate-300 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-col gap-5 border-b border-slate-200 pb-5 dark:border-slate-800 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <Link to="/pastes" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
              <ArrowLeft size={17} aria-hidden="true" />
              Back to pastes
            </Link>
            <h1 className="mt-4 break-words text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              {paste.title || "Untitled paste"}
            </h1>
          </div>
          {paste.isFavorite && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-rose-50 px-3 py-1.5 text-sm font-semibold text-rose-600 dark:bg-rose-950/50 dark:text-rose-300">
              <Heart size={16} className="fill-current" aria-hidden="true" />
              Favorite
            </span>
          )}
        </div>

        <p className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
          <CalendarDays size={18} aria-hidden="true" />
          {formattedDate}
        </p>
        <div className="mt-6 whitespace-pre-wrap break-words text-base leading-8 text-slate-700 dark:text-slate-200">
          {paste.content}
        </div>
      </article>
    </main>
  );
};

export default ViewPaste;

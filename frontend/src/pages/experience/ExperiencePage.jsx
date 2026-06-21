import ReactMarkdown from "react-markdown";
import experienceContent from "@content/experience.mdx?raw";

const ExperiencePage = () => {
  return (
    <div className="flex flex-col items-center py-12">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl font-bold tracking-wide uppercase text-teal-500 mb-8 border-b-2 border-teal-500 pb-3">
          Experience
        </h1>
        <div className="prose prose-zinc dark:prose-invert prose-sm prose-h2:text-base prose-h2:font-semibold prose-h2:text-zinc-900 dark:prose-h2:text-zinc-100 prose-h2:mb-0 prose-strong:text-zinc-500 dark:prose-strong:text-zinc-400 prose-hr:border-zinc-200 dark:prose-hr:border-zinc-700 max-w-none">
          <ReactMarkdown>{experienceContent}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;

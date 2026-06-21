import ReactMarkdown from "react-markdown";
import summaryContent from "@content/about.mdx?raw";

const Summary = () => {
  return (
    <div className="prose prose-zinc dark:prose-invert prose-sm prose-h2:text-base prose-h2:font-semibold prose-h2:text-zinc-900 dark:prose-h2:text-zinc-100 prose-h2:mb-0 prose-strong:text-zinc-500 dark:prose-strong:text-zinc-400 prose-hr:border-zinc-200 dark:prose-hr:border-zinc-700 max-w-none">
      <ReactMarkdown>{summaryContent}</ReactMarkdown>
    </div>
  );
};

export default Summary;

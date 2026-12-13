function renderInline(text, keyPrefix) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={`${keyPrefix}-${i}`} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={`${keyPrefix}-${i}`}>{part}</span>;
  });
}

export default function ContentRenderer({ content }) {
  const blocks = content.trim().split(/\n\n+/);

  return (
    <div className="flex flex-col gap-4">
      {blocks.map((block, i) => {
        const codeMatch = block.match(/^```(\w+)?\n([\s\S]*?)```$/);
        if (codeMatch) {
          return (
            <pre
              key={i}
              className="overflow-x-auto rounded-sig bg-ink px-5 py-4 text-sm leading-relaxed text-teal-light"
            >
              <code className="font-mono">{codeMatch[2].trim()}</code>
            </pre>
          );
        }
        return (
          <p key={i} className="text-[15px] leading-relaxed text-ink/90">
            {renderInline(block, i)}
          </p>
        );
      })}
    </div>
  );
}

/** Heading text that never breaks a line inside a hyphenated word, such as "29-year-old". */
export function HeadingText({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

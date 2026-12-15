/** Tiny code highlighter for the output game. Colours: .tk-* in docs.css. */
const KW =
  /\b(def|if|in|return|while|and|else|for|global|print|range|len|SET|GET|TTL|NX|EX|const|let|var|int|cout|console|log|setTimeout|Promise|then|true|false|import|from)\b/g;

export function highlight(line: string, commentMark = "#") {
  const ci = line.indexOf(commentMark);
  const code = ci >= 0 ? line.slice(0, ci) : line;
  const comment = ci >= 0 ? line.slice(ci) : "";
  const parts: React.ReactNode[] = [];
  let last = 0;
  const re = new RegExp(`${KW.source}|(\\d+)|(->)`, "g");
  let m: RegExpExecArray | null;
  while ((m = re.exec(code))) {
    if (m.index > last) parts.push(code.slice(last, m.index));
    const cls = m[1] ? "tk-kw" : m[2] ? "tk-num" : "tk-op";
    parts.push(
      <span key={m.index} className={cls}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  parts.push(code.slice(last));
  if (comment) parts.push(<span key="c" className="tk-cm">{comment}</span>);
  return parts;
}

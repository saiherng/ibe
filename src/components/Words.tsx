/** Text split into words, so that ScrollEffects can move them one by one. */
export const Words = ({ children }: { children: string }) =>
  children
    .trim()
    .split(/\s+/)
    .flatMap((word, i) => [i ? ' ' : '', <span key={i} className="w1">{word}</span>])

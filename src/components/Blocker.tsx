import type { BlockerProps } from "../global/types";

export default function Blocker({ children }: BlockerProps) {
  return <div className="Blocker">{children}</div>;
}

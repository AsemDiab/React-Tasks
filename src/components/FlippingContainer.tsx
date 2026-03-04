import "../styles/FlippingContainer.css";
import type { FlippingContainerProps } from "../global/types";
export default function FlippingContainer({
  children,
  isBackVisible,
  toggleFace,
}: FlippingContainerProps) {
  return (
    <div
      className={`cardContainer ${isBackVisible ? " flippedCard" : ""}`}
      onClick={() => {
        toggleFace();
      }}
    >
      {children}
    </div>
  );
}

export type FlippingContainerProps = {
  children: React.ReactNode;
  zIndex?: number;
  offsetX?: string;
  offsetY?: string;
  transitionDelay?: number;
  dealt?: boolean;

  isBackVisible: boolean;
  toggleFace: () => void;
};

export type CardEntity = {
  contentIndex: number;
  isBackVisible: boolean;
};

export type CardPosition = { row: number; col: number };

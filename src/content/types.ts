export type Photo = {
  src: string;
  alt: string;
  /** Intrinsic size of the file in /public, used for aspect ratios. */
  width: number;
  height: number;
  /** Where to anchor the crop (CSS object-position), for photos whose subject sits off-centre. */
  focus?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

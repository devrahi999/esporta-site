export type Testimonial = {
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
};

/** Publish only feedback approved as authentic by Esporta. */
export const testimonials: Testimonial[] = [];

import type { ElementType, ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
};

/** Central page-width container with responsive gutters (supports 320px+). */
export function Container({ children, className = "", as: Tag = "div" }: ContainerProps) {
  return (
    <Tag className={`mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-14 ${className}`}>
      {children}
    </Tag>
  );
}

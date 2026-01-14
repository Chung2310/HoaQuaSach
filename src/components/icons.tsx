import type { SVGProps } from "react";

export const FruitIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2a3 3 0 0 0-3 3v2c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2V5a3 3 0 0 0-3-3z" />
    <path d="M12 22s-4.5-4-4.5-8a4.5 4.5 0 0 1 4.5-4.5" />
    <path d="M12 22s4.5-4 4.5-8a4.5 4.5 0 0 0-4.5-4.5" />
  </svg>
);

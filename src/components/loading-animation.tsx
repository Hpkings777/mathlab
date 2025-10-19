
"use client";

import { SVGProps } from "react";

const HPLabsLogo = (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      {...props}
    >
      <path d="M10 20 H30 V80 H10 V20 Z" fill="currentColor" />
      <path d="M40 20 H60 V35 H50 V50 H60 V80 H40 V65 H50 V50 H40 V20 Z" fill="currentColor" />
      <path d="M70 20 H90 V35 H80 V80 H70 V20 Z" fill="currentColor" />
    </svg>
);


export default function LoadingAnimation() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
      <div className="relative h-24 w-24">
        <div className="absolute inset-0 animate-[spin_4s_linear_infinite] rounded-full border-4 border-dashed border-primary"></div>
        <div className="absolute inset-2 animate-[spin_4s_linear_infinite_reverse] rounded-full border-4 border-dashed border-accent"></div>
        <HPLabsLogo className="h-full w-full p-4 text-foreground" />
      </div>
      <p className="mt-6 text-lg font-semibold text-muted-foreground animate-pulse">
        Powered by HP Labs
      </p>
    </div>
  );
}

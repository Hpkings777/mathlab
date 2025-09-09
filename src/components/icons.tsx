import { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
    return (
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
            <path d="M4 20V4l8 16L20 4v16" />
            <path d="M11 12h-1" />
            <path d="m15 12 5-8" />
        </svg>
    );
}

export function AnimatedLogo(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            {...props}
        >
            <defs>
                <path id="m-path" d="M20 80 V20 L50 80 L80 20 V80" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </defs>
            <use href="#m-path" />
            
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" opacity="0.3">
                <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="20s" repeatCount="indefinite" />
            </circle>

            <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" opacity="0.3">
                <animateTransform attributeName="transform" type="rotate" from="360 50 50" to="0 50 50" dur="15s" repeatCount="indefinite" />
            </circle>
            
            {/* Revolving particles */}
            <g fill="currentColor" opacity="0.7">
                <circle r="3">
                    <animateMotion dur="10s" repeatCount="indefinite" path="M50,5 A45,45 0 1,1 49.9,5 Z" />
                </circle>
                <rect width="4" height="4" x="-2" y="-2">
                    <animateMotion dur="8s" repeatCount="indefinite" path="M50,15 A35,35 0 1,1 49.9,15 Z" />
                </rect>
                 <path d="M-2,-2 L2,-2 L0,2 Z">
                     <animateMotion dur="12s" repeatCount="indefinite" path="M50,5 A45,45 0 1,0 49.9,5 Z" />
                </path>
            </g>
        </svg>
    );
}

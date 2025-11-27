import { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
            <path d="M16 6V4a4 4 0 0 0-8 0v2H4v16h16V6h-4ZM10 4a2 2 0 0 1 4 0v2h-4V4Zm8 16H6V8h2v2h2V8h4v2h2V8h2v12Z" />
        </svg>
    );
}

"use client";
import { useState } from "react";
type props = {
    text: string;
}

export default function CopyButton({ text }: props) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <button className="btn-primary" onClick={handleCopy}>
            {copied ? "Copied!" : "Copy address"}
        </button>
    );
}
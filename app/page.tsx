"use client";

import { useEffect, useRef } from "react";
import { terminalHtml, terminalScript } from "./terminal-content";

export default function Home() {
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    // Run the original terminal logic (themes, matrix rain, ask-anything
    // smart replies, sticky type box) against the rendered markup.
    const script = document.createElement("script");
    script.textContent = terminalScript;
    document.body.appendChild(script);
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: terminalHtml }} />;
}

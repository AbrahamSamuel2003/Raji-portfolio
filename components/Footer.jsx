"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer>
      © <span id="yr">{year}</span> Thanga Rajeshwari G · Tenkasi, India
    </footer>
  );
}

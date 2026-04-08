"use client";
import { useState, useEffect } from "react";

export function useIsNigeria() {
  const [isNigeria, setIsNigeria] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((data) => {
        setIsNigeria(data.country_code === "NG");
      })
      .catch(() => {
        // default to USD on error
      })
      .finally(() => setLoading(false));
  }, []);

  return { isNigeria, loading };
}

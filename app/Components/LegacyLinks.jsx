"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const destinations = {
  "#about": "/about", "#contact": "/contact", "#services": "/services",
  "#projects": "/projects", "#meet-our-team": "/meet-our-team",
  "#automotive": "/services/automotive", "#graphic-design": "/services/graphic-design",
};

export default function LegacyLinks() {
  const router = useRouter();
  useEffect(() => {
    function redirect() {
      const path = destinations[window.location.hash];
      if (path) router.replace(path + window.location.search);
    }
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [router]);
  return null;
}

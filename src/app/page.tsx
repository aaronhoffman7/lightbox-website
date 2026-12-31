// Server Component (no "use client" here)
import { preload } from "react-dom";
import HomeView from "./components/HomeView";

export default function Page() {
  // The hero poster is the largest thing on first paint, so fetch it right away
  preload("/videos/droneWebsite-poster.jpg", { as: "image", fetchPriority: "high" });

  return <HomeView />;
}

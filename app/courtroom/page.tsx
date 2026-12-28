import type { Metadata } from "next";
import VirtualCourtroom from "../components/VirtualCourtroom";

export const metadata: Metadata = {
  title: "Virtual Courtroom | MCT Students’ Union",
  description: "Explore an interactive 3D courtroom experience created for the MCT Students’ Union student hub.",
};

export default function CourtroomPage() {
  return <VirtualCourtroom />;
}

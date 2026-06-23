import { redirect } from "next/navigation";

// Omdirigera till den dynamiska tjänstesidan
export default function KoksrenoveringPage() {
  redirect("/tjanster/koksrenovering");
}

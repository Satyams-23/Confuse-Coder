import { redirect } from "next/navigation";

// Short link DM'd to people who comment AUDIT on Dev 30 (vibe-coded app security audit prompt).
export default function AuditShortLink() {
  redirect("/notes/dev/30_vibe_app_security_audit");
}

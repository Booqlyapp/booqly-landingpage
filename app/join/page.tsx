import { redirect } from "next/navigation";

function sanitizeRef(raw: string | string[] | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return (value || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 12);
}

/** Old QR codes used the marketing host. Hand them to the same API opener as booking emails. */
export default async function JoinReferralPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string | string[] }>;
}) {
  const params = await searchParams;
  const ref = sanitizeRef(params.ref);
  if (!ref) {
    redirect("https://api.booqlyapp.com/join");
  }
  redirect(`https://api.booqlyapp.com/join?ref=${encodeURIComponent(ref)}`);
}

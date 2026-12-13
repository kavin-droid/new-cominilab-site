// Production hosts submit through the production API into production contactMessages.
// Other hosts retain the isolated-staging form used by site previews. Firebase web API keys below are public.
// Production Firestore remains API-only: no client rules change is needed.
export const CONTACT_SAVING_ON = true;
const PROJECT = "comini-lab-redesign-stagging";
const API_KEY = "AIzaSyC1-NnZJ_fu9lUICXSfqQbHRAB2VsvsYP0";
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;

export type ContactMessage = { name: string; email: string; role: string; schoolName: string; message: string };

let pendingProduction: { body: string; id: string } | null = null;

const id = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");

/** Saves one message; resolves when Firestore has it, throws if it couldn't be saved. */
export async function saveContactMessage(m: ContactMessage): Promise<void> {
  if (!CONTACT_SAVING_ON) return;
  // Production uses the API; Firestore stays closed to direct client writes.
  if (location.hostname === 'lab.comini.in' || location.hostname === 'comini-lab-redesign.web.app' || location.hostname === 'comini-lab-redesign.firebaseapp.com') {
    const body = JSON.stringify(m);
    if (pendingProduction?.body !== body) pendingProduction = { body, id: crypto.randomUUID() };
    const res = await fetch('https://cominilab-app-28y7k3yp.uc.gateway.dev/v1/public/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...m, id: pendingProduction.id }), signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) throw new Error(`contact message not saved (${res.status})`);
    pendingProduction = null;
    return;
  }
  const str = (v: string) => ({ stringValue: v });
  const res = await fetch(`${BASE}:commit?key=${API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      writes: [{
        update: {
          name: `projects/${PROJECT}/databases/(default)/documents/contactMessages/${id()}`,
          fields: { name: str(m.name), email: str(m.email), role: str(m.role), schoolName: str(m.schoolName), message: str(m.message), page: str(location.href) },
        },
        currentDocument: { exists: false },
        // the time comes from the server, so the rules can check it
        updateTransforms: [{ fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }],
      }],
    }),
  });
  if (!res.ok) throw new Error(`contact message not saved (${res.status})`);
}

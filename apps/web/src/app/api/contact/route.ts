import { after } from "next/server";
import { handleContact } from "@/lib/contact-handler";

export async function POST(request: Request) {
  // The visitor gets the answer first; the lead goes to Salesforge after the response is sent.
  return handleContact(request, { background: (task) => after(task) });
}

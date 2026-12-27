import { NextResponse } from "next/server";

import { sendQuoteRequest, type QuoteRequest } from "@/lib/email";
import { addToList, serviceNames } from "@/lib/leads";

export async function POST(request: Request) {
  let body: Partial<QuoteRequest> & { website?: string };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  // People don't see this field. Robots fill it in, and get no hint that it
  // gave them away.
  if (body.website) return NextResponse.json({ ok: true });

  const name = body.name?.trim().slice(0, 200);
  const email = body.email?.trim().slice(0, 200);
  const phone = body.phone?.trim().slice(0, 40);
  const serviceType = body.serviceType?.trim();
  const textOk = body.textOk === true;

  if (!name || !email || !serviceType) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and service type are required." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!Object.hasOwn(serviceNames, serviceType)) {
    return NextResponse.json(
      { ok: false, error: "Please choose a valid service type." },
      { status: 400 }
    );
  }

  if (textOk && (phone ?? "").replace(/\D/g, "").length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please add your phone number, or untick the box for texts.",
      },
      { status: 400 }
    );
  }

  const quote: QuoteRequest = {
    name,
    email,
    phone,
    address: body.address?.trim().slice(0, 300),
    serviceType,
    notes: body.notes?.trim().slice(0, 3000),
    textOk,
    ad: body.ad?.slice(0, 100),
    adSource: body.adSource?.slice(0, 100),
  };

  // The request has arrived once either of them has it.
  const [mail, listed] = await Promise.all([
    sendQuoteRequest(quote),
    addToList(quote),
  ]);

  if (!mail.ok && !listed) {
    return NextResponse.json(
      { ok: false, error: "Something went wrong sending your request." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}

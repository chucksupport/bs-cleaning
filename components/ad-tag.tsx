"use client";

import * as React from "react";

import { rememberAd } from "@/lib/ad-tag";

/** Remembers which ad a visitor came from, for the quote form. */
export function AdTag() {
  React.useEffect(rememberAd, []);
  return null;
}

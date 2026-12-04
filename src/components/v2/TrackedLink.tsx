"use client";

import SmartLink, { type SmartLinkProps, type TrackSpec } from "./SmartLink";

/** SmartLink with a required track spec. */
export default function TrackedLink(props: SmartLinkProps & { track: TrackSpec }) {
  return <SmartLink {...props} />;
}

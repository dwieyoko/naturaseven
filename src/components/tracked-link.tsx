"use client";

import * as React from "react";
import Link, { type LinkProps } from "next/link";
import {
  trackConversionEvent,
  type ConversionEventName,
} from "@/lib/analytics";

interface TrackingProps {
  eventName: ConversionEventName;
  eventLocation: string;
  eventLabel?: string;
}

export interface TrackedAnchorProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    TrackingProps {}

export function TrackedAnchor({
  eventName,
  eventLocation,
  eventLabel,
  onClick,
  ...props
}: TrackedAnchorProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackConversionEvent(eventName, {
      location: eventLocation,
      label: eventLabel,
    });
    onClick?.(e);
  };

  return <a {...props} onClick={handleClick} />;
}

export interface TrackedNextLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>,
    LinkProps,
    TrackingProps {}

export function TrackedNextLink({
  eventName,
  eventLocation,
  eventLabel,
  onClick,
  ...props
}: TrackedNextLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackConversionEvent(eventName, {
      location: eventLocation,
      label: eventLabel,
    });
    onClick?.(e);
  };

  return <Link {...props} onClick={handleClick} />;
}

import React from "react";
import { Balancer } from "react-wrap-balancer";

export default function BalancedText({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Balancer>{children}</Balancer>;
}

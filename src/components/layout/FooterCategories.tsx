"use client";

import React from "react";
import Link from "next/link";
import { FooterColumn, footerLinkStyles } from "@/components/layout/footerParts";
import { categoryHref } from "@/lib/catalog";
import { useCategories } from "@/lib/useCategories";

export function FooterCategories() {
  const { status, categories } = useCategories();

  if (status === "error") return null;

  return (
    <FooterColumn title="Repair categories">
      <ul className="flex flex-col gap-1" aria-busy={status === "loading"}>
        {status === "loading"
          ? Array.from({ length: 6 }, (_, index) => (
              <li key={index} aria-hidden className="flex min-h-8 items-center">
                <span className="h-3 w-28 animate-pulse rounded-full bg-deep-line" />
              </li>
            ))
          : categories.map((category) => (
              <li key={category.value}>
                <Link href={categoryHref(category.value)} className={footerLinkStyles}>
                  {category.label}
                </Link>
              </li>
            ))}
      </ul>
    </FooterColumn>
  );
}

import Link from "next/link";
import type { ComponentProps } from "react";
import { isPreview } from "@/content/site";

/*
  PAGE LINK: a normal Next.js <Link> on the real site. In the shareable preview (plain files, no server)
  it becomes a plain <a>, because the preview can't do Next's in-app page loading.
*/
export function PageLink({ href, ...rest }: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  if (isPreview) return <a href={href} {...rest} />;
  return <Link href={href} {...(rest as Omit<ComponentProps<typeof Link>, "href">)} />;
}

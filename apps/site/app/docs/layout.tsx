import { DocsLayout } from "fumadocs-ui/layouts/docs"
import { baseOptions, hubLink } from "@/lib/layout.shared"
import { source } from "@/lib/source"

export default function Layout({ children }: LayoutProps<"/docs">) {
  // The sidebar already is the docs, so it only keeps the link to the hub.
  return (
    <DocsLayout tree={source.getPageTree()} {...baseOptions()} links={[hubLink]}>
      {children}
    </DocsLayout>
  )
}

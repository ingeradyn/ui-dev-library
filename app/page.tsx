import Link from "next/link";
import {
  ArrowRight,
  Blocks,
  Command,
  FormInput,
  LayoutDashboard,
  Layers3,
  Palette,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const categories: {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  action: string;
}[] = [
  {
    title: "Foundations",
    description:
      "The colors, type, and spacing behind a consistent interface. Start with the small details that make every screen feel considered.",
    icon: Palette,
    href: "/components",
    action: "Explore foundations",
  },
  {
    title: "Components",
    description:
      "Flexible building blocks for the everyday moments in your product.",
    icon: Blocks,
    href: "/components",
    action: "Browse components",
  },
  {
    title: "Forms & inputs",
    description:
      "Clear, accessible controls help people share information with confidence. Explore fields, selectors, toggles, and the patterns that bring them together.",
    icon: FormInput,
    href: "/components",
    action: "View form patterns",
  },
  {
    title: "Navigation",
    description:
      "Help people find their way around, with menus and wayfinding that stay out of the way.",
    icon: LayoutDashboard,
    href: "/components",
    action: "See navigation",
  },
  {
    title: "Overlays & menus",
    description:
      "Keep secondary actions close at hand. Dialogs, popovers, and menus give useful context without losing your place.",
    icon: Command,
    href: "/components",
    action: "Explore overlays",
  },
  {
    title: "Patterns",
    description:
      "Combine components into practical, reusable solutions for common product needs.",
    icon: Layers3,
    href: "/components",
    action: "Discover patterns",
  },
];

export default function Home() {
  return (
    <main className="flex-1 bg-muted/30">
      <section className="mx-auto w-full max-w-7xl px-6 py-14 sm:px-10 sm:py-20">
        <div className="mb-10 max-w-2xl space-y-3 sm:mb-12">
          <p className="text-sm font-medium text-primary">Studio UI library</p>
          <h1 className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            A thoughtful foundation for better interfaces.
          </h1>
          <p className="text-base leading-7 text-muted-foreground">
            Explore the building blocks and patterns that help your team design
            and ship with consistency.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map(({ title, description, icon: Icon, href, action }) => (
            <Card key={title} className="h-full gap-0 rounded-2xl border-border/70 bg-background shadow-sm transition-shadow hover:shadow-md">
              <CardHeader className="gap-5 px-5 pt-5">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <CardTitle className="text-lg font-semibold">{title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col px-5 pb-5 pt-2">
                <p className="text-sm leading-6 text-muted-foreground">{description}</p>
                <Button
                  nativeButton={false}
                  render={<Link href={href} />}
                  variant="link"
                  className="mt-auto h-auto justify-start px-0 pt-6 text-primary"
                >
                  {action}
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}

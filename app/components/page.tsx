import {
  Activity,
  Box,
  Check,
  Plus,
  Sparkles,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const componentGroups = [
  {
    name: "Actions",
    items: ["Button", "Button Group", "Command", "Context Menu", "Dropdown Menu", "Menubar", "Toggle", "Toggle Group"],
  },
  {
    name: "Forms",
    items: ["Checkbox", "Combobox", "Field", "Input", "Input Group", "Input OTP", "Label", "Native Select", "Radio Group", "Select", "Slider", "Switch", "Textarea"],
  },
  {
    name: "Layout",
    items: ["Accordion", "Aspect Ratio", "Card", "Collapsible", "Direction", "Resizable", "Scroll Area", "Separator", "Tabs"],
  },
  {
    name: "Feedback",
    items: ["Alert", "Alert Dialog", "Dialog", "Drawer", "Hover Card", "Popover", "Progress", "Skeleton", "Spinner", "Toast", "Tooltip"],
  },
  {
    name: "Navigation",
    items: ["Breadcrumb", "Navigation Menu", "Pagination", "Sheet", "Sidebar"],
  },
  {
    name: "Data display",
    items: ["Avatar", "Badge", "Calendar", "Carousel", "Chart", "Table"],
  },
  {
    name: "Content",
    items: ["Attachment", "Bubble", "Code Block", "Empty", "Item", "Kbd", "Marker", "Message", "Message Scroller", "Questionnaire", "Trace"],
  },
];

export default function ComponentsPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-8 sm:px-10 sm:py-12">
        <section id="top" className="flex flex-col gap-4 border-b pb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Library</span>
            <span aria-hidden="true">/</span>
            <span className="text-foreground">Components</span>
          </div>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Components</h1>
                <Badge variant="secondary">63 available</Badge>
              </div>
              <p className="text-base leading-7 text-muted-foreground">
                A set of accessible, reusable building blocks for your next idea.
                Browse the collection or preview a few of them below.
              </p>
            </div>
            <Button>
              <Plus data-icon="inline-start" />
              Add component
            </Button>
          </div>
        </section>

        <section aria-labelledby="preview-heading" className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Preview</p>
              <h2 id="preview-heading" className="mt-1 text-xl font-semibold tracking-tight">Common building blocks</h2>
            </div>
            <span className="hidden text-sm text-muted-foreground sm:block">Default theme · Neutral</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
                <CardDescription>Actions with a clear visual hierarchy.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-2">
                <Button>Continue</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Delete</Button>
                <Button size="icon" variant="outline" aria-label="Add">
                  <Plus />
                </Button>
              </CardContent>
              <CardFooter className="text-xs text-muted-foreground">Button · 6 variants</CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Status badges</CardTitle>
                <CardDescription>Compact labels for status and category.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-2">
                <Badge><Check data-icon="inline-start" />Complete</Badge>
                <Badge variant="secondary">In progress</Badge>
                <Badge variant="outline">Draft</Badge>
                <Badge variant="destructive">Needs attention</Badge>
              </CardContent>
              <CardFooter className="text-xs text-muted-foreground">Badge · 4 variants</CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Form controls</CardTitle>
                <CardDescription>Inputs with labels and sensible spacing.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="project-name">Project name</Label>
                  <Input id="project-name" placeholder="e.g. Design system" />
                </div>
                <Separator />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <Checkbox id="notifications" defaultChecked />
                    <Label htmlFor="notifications">Email notifications</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch id="public-project" />
                    <Label htmlFor="public-project">Public project</Label>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tabs &amp; accordion</CardTitle>
                <CardDescription>Organize content into compact sections.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <Tabs defaultValue="overview">
                  <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="activity">Activity</TabsTrigger>
                    <TabsTrigger value="settings">Settings</TabsTrigger>
                  </TabsList>
                  <TabsContent value="overview" className="pt-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2"><Activity className="size-4" /> Your workspace is up to date.</div>
                  </TabsContent>
                  <TabsContent value="activity" className="pt-3 text-sm text-muted-foreground">Recent changes will appear here.</TabsContent>
                  <TabsContent value="settings" className="pt-3 text-sm text-muted-foreground">Manage your workspace preferences.</TabsContent>
                </Tabs>
                <Separator />
                <Accordion>
                  <AccordionItem value="details">
                    <AccordionTrigger>What is included?</AccordionTrigger>
                    <AccordionContent>Accessible primitives, thoughtful defaults, and composable React components.</AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <CardTitle>Loading states</CardTitle>
                    <CardDescription>Skeletons help communicate content that is on its way.</CardDescription>
                  </div>
                  <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                    <Sparkles className="size-4" />
                  </span>
                </div>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-[1fr_2fr]">
                <div className="flex items-center gap-3">
                  <Skeleton className="size-10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3 w-2/3" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-5/6" />
                  <Skeleton className="h-3 w-2/3" />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section aria-labelledby="catalog-heading" className="space-y-5">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Catalog</p>
            <h2 id="catalog-heading" className="mt-1 text-xl font-semibold tracking-tight">Explore the collection</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {componentGroups.map((group) => (
              <Card key={group.name} size="sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Box className="size-4 text-muted-foreground" />
                    {group.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge key={item} variant="outline" className="font-normal">{item}</Badge>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <footer className="flex flex-col justify-between gap-2 border-t pt-5 text-sm text-muted-foreground sm:flex-row">
          <span>Studio UI · Component library</span>
          <span>Built with shadcn/ui</span>
        </footer>
      </div>
    </main>
  );
}

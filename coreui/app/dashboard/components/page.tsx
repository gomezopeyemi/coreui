// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// app/dashboard/components/page.tsx
// Interactive component showcase / documentation page.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

"use client";

import * as React from "react";
import {
  Plus, Trash2, Download, Search, Settings,
  ArrowRight, Check, AlertCircle, Star,
} from "lucide-react";
import { AppShell } from "@/components/layout/main-layout";
import { PageHeader } from "@/components/layout/navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Input, Textarea } from "@/components/ui/input";
import { DataTable } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Modal, DialogFooter } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";

// ── DEMO SECTION WRAPPER ──────────────────────────────
const DemoSection = ({
  title,
  description,
  children,
  code,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  code?: string;
}) => {
  const [showCode, setShowCode] = React.useState(false);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
          {code && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCode((v) => !v)}
            >
              {showCode ? "Hide" : "View"} code
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3 items-start">
          {children}
        </div>
        {showCode && code && (
          <pre className="mt-4 code-block overflow-x-auto text-xs leading-relaxed">
            {code}
          </pre>
        )}
      </CardContent>
    </Card>
  );
};

// ── TABLE DEMO DATA ───────────────────────────────────
const demoColumns = [
  { key: "name",   label: "Name" },
  { key: "role",   label: "Role" },
  { key: "status", label: "Status", type: "badge" as const },
  { key: "joined", label: "Joined", format: "date" as const, align: "right" as const },
];

const demoData = [
  { name: "Alex Johnson",  role: "Engineer",   status: "active",   joined: "2024-01-10" },
  { name: "Maria Garcia",  role: "Designer",   status: "active",   joined: "2024-03-22" },
  { name: "Sam Lee",       role: "PM",         status: "pending",  joined: "2024-06-01" },
  { name: "Jordan Kim",    role: "Marketing",  status: "inactive", joined: "2023-11-15" },
];

// ── PAGE ──────────────────────────────────────────────
export default function ComponentsPage() {
  const { toast } = useToast();
  const [modalOpen, setModalOpen] = React.useState(false);

  return (
    <AppShell navbarTitle="Components" navbarSubtitle="UI component library">
      <div className="max-w-4xl mx-auto space-y-6">
        <PageHeader
          title="Component Library"
          description="All CoreUI components in one place. Click 'View code' to see usage."
          breadcrumb={[{ label: "Dashboard" }, { label: "Components" }]}
        />

        {/* ── BUTTONS ──────────────────────────────── */}
        <DemoSection
          title="Buttons"
          description="All button variants and sizes."
          code={`<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>
<Button isLoading>Loading...</Button>
<Button leftIcon={<Plus />}>Add Item</Button>`}
        >
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button isLoading loadingText="Saving...">Save</Button>
          <Button leftIcon={<Plus className="h-4 w-4" />}>Add Item</Button>
          <Button rightIcon={<ArrowRight className="h-4 w-4" />} variant="outline">
            Continue
          </Button>
          <Button size="sm" variant="secondary">Small</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" variant="outline" aria-label="Settings">
            <Settings className="h-4 w-4" />
          </Button>
        </DemoSection>

        {/* ── BADGES ───────────────────────────────── */}
        <DemoSection
          title="Badges"
          description="Status indicators and labels."
          code={`<Badge>Default</Badge>
<Badge variant="primary">Primary</Badge>
<StatusBadge status="success" />
<StatusBadge status="pending" />
<StatusBadge status="failed" />`}
        >
          <Badge>Default</Badge>
          <Badge variant="primary">Primary</Badge>
          <StatusBadge status="success" />
          <StatusBadge status="pending" />
          <StatusBadge status="failed" />
          <StatusBadge status="warning" />
          <StatusBadge status="inactive" />
          <Badge variant="success" dot>Active</Badge>
          <Badge variant="danger">Critical</Badge>
        </DemoSection>

        {/* ── INPUTS ───────────────────────────────── */}
        <DemoSection
          title="Inputs"
          description="Form input components."
          code={`<Input label="Email" placeholder="you@example.com" />
<Input label="Password" type="password" hint="Min 8 chars" />
<Input error="Required field" label="Username" />
<Input leftAddon={<Search />} placeholder="Search..." />`}
        >
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Email address" placeholder="you@example.com" type="email" />
            <Input label="Password" type="password" hint="Minimum 8 characters" />
            <Input
              label="Username"
              defaultValue="invalid-name!"
              error="Only letters and numbers allowed"
            />
            <Input
              placeholder="Search components..."
              leftAddon={<Search className="h-3.5 w-3.5" />}
            />
            <div className="sm:col-span-2">
              <Textarea label="Description" placeholder="Add a short description..." rows={3} />
            </div>
          </div>
        </DemoSection>

        {/* ── TABS ─────────────────────────────────── */}
        <DemoSection
          title="Tabs"
          description="Three tab variants: default, pills, underline."
        >
          <div className="w-full space-y-6">
            {/* Default */}
            <div>
              <p className="text-xs text-ink-tertiary mb-2 font-medium">Default</p>
              <Tabs defaultValue="a">
                <TabsList>
                  <TabsTrigger value="a">Overview</TabsTrigger>
                  <TabsTrigger value="b">Analytics</TabsTrigger>
                  <TabsTrigger value="c">Settings</TabsTrigger>
                </TabsList>
                <TabsContent value="a">
                  <p className="text-sm text-ink-secondary">Overview content here.</p>
                </TabsContent>
                <TabsContent value="b">
                  <p className="text-sm text-ink-secondary">Analytics content here.</p>
                </TabsContent>
                <TabsContent value="c">
                  <p className="text-sm text-ink-secondary">Settings content here.</p>
                </TabsContent>
              </Tabs>
            </div>

            {/* Pills */}
            <div>
              <p className="text-xs text-ink-tertiary mb-2 font-medium">Pills</p>
              <Tabs defaultValue="a">
                <TabsList variant="pills">
                  <TabsTrigger value="a" variant="pills">Overview</TabsTrigger>
                  <TabsTrigger value="b" variant="pills">Analytics</TabsTrigger>
                  <TabsTrigger value="c" variant="pills">Settings</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            {/* Underline */}
            <div>
              <p className="text-xs text-ink-tertiary mb-2 font-medium">Underline</p>
              <Tabs defaultValue="a">
                <TabsList variant="underline">
                  <TabsTrigger value="a" variant="underline">Overview</TabsTrigger>
                  <TabsTrigger value="b" variant="underline">Analytics</TabsTrigger>
                  <TabsTrigger value="c" variant="underline">Settings</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </DemoSection>

        {/* ── MODAL ────────────────────────────────── */}
        <DemoSection
          title="Modal"
          description="Accessible dialog built on Radix UI."
          code={`<Modal
  trigger={<Button>Open Modal</Button>}
  title="Confirm action"
  description="Are you sure you want to proceed?"
  footer={
    <>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger">Delete</Button>
    </>
  }
>
  <p>This action cannot be undone.</p>
</Modal>`}
        >
          <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
          <Modal
            open={modalOpen}
            onOpenChange={setModalOpen}
            title="Delete workspace"
            description="This action is permanent and cannot be undone."
            footer={
              <>
                <Button variant="ghost" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  onClick={() => {
                    setModalOpen(false);
                    toast({ title: "Workspace deleted", variant: "danger" });
                  }}
                >
                  Delete workspace
                </Button>
              </>
            }
          >
            <div className="flex items-start gap-3 p-3 rounded-xl bg-danger-light border border-red-200">
              <AlertCircle className="h-4 w-4 text-danger mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-danger">Warning</p>
                <p className="text-xs text-danger/80 mt-0.5">
                  All projects, data, and configurations will be permanently removed.
                </p>
              </div>
            </div>
          </Modal>
        </DemoSection>

        {/* ── TOAST ────────────────────────────────── */}
        <DemoSection
          title="Toasts"
          description="Non-blocking notification system."
          code={`const { toast } = useToast()

toast({ title: "Changes saved!", variant: "success" })
toast({ title: "Something went wrong", variant: "danger" })
toast({ title: "Review required", variant: "warning" })`}
        >
          <Button
            variant="outline"
            onClick={() => toast({ title: "Changes saved!", description: "Your settings have been updated.", variant: "success" })}
          >
            Success toast
          </Button>
          <Button
            variant="outline"
            onClick={() => toast({ title: "Something went wrong", description: "Please try again.", variant: "danger" })}
          >
            Error toast
          </Button>
          <Button
            variant="outline"
            onClick={() => toast({ title: "Review required", description: "Your account needs attention.", variant: "warning" })}
          >
            Warning toast
          </Button>
          <Button
            variant="outline"
            onClick={() => toast({ title: "Deployment started", description: "Your app is being deployed." })}
          >
            Default toast
          </Button>
        </DemoSection>

        {/* ── TABLE ────────────────────────────────── */}
        <DemoSection
          title="Data Table"
          description="Sortable table with badge support and date formatting."
        >
          <div className="w-full">
            <DataTable columns={demoColumns} data={demoData} sortable />
          </div>
        </DemoSection>

        {/* ── CARDS ────────────────────────────────── */}
        <DemoSection title="Cards" description="Card layout variants.">
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card padding="md">
              <p className="text-sm font-semibold text-ink-primary">Default Card</p>
              <p className="text-xs text-ink-secondary mt-1">With padding prop</p>
            </Card>
            <Card padding="md" hover>
              <p className="text-sm font-semibold text-ink-primary">Hover Card</p>
              <p className="text-xs text-ink-secondary mt-1">Lifts on hover</p>
            </Card>
            <Card padding="md" bordered={false}>
              <p className="text-sm font-semibold text-ink-primary">No Border</p>
              <p className="text-xs text-ink-secondary mt-1">Shadow only</p>
            </Card>
          </div>
        </DemoSection>
      </div>
    </AppShell>
  );
}

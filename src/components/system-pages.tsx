import { SystemPage } from "@/components/system-page-partials";

export function ErrorPage() {
  return <SystemPage type="error" text="Oops..." subtext="An unexpected error happened." />;
}

export function NotFoundPage() {
  return <SystemPage type="not_found" text="404" subtext="This page doesn't exist." />;
}

export function LoaderPage() {
  return <SystemPage type="loading" />;
}

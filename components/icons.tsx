import * as Icons from "lucide-react";

type IconName = keyof typeof Icons;

export function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = Icons[name as IconName] as React.ComponentType<{ className?: string }> | undefined;
  if (!Icon) {
    return <Icons.Circle className={className} />;
  }
  return <Icon className={className} />;
}

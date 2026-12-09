import { contact, freeCall } from "@/content/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "./SiteIcons";

/**
 * Every "talk to me" button: opens a WhatsApp chat with Masha, with the WhatsApp
 * icon, and "שיחת היכרות ללא עלות" underneath.
 */
export function WhatsAppCta({
  label,
  className,
  size,
  align = "center",
}: {
  label: string;
  className?: string;
  size?: "default" | "lg";
  align?: "center" | "start";
}) {
  return (
    <div className={cn("flex shrink-0 flex-col gap-2", align === "center" ? "items-center" : "items-start")}>
      <Button asChild size={size} className={cn("gap-2.5 rounded-full", className)}>
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
          <WhatsappIcon className="h-5 w-5 shrink-0" />
          {label}
        </a>
      </Button>
      <span className="text-sm font-medium text-foreground/70">{freeCall}</span>
    </div>
  );
}

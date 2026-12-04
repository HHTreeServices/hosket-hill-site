import { site, whatsappUrl } from "@/data/site";
import { WhatsApp } from "./Icons";

// Floating WhatsApp button, bottom right. A round button on phones; on larger
// screens the label slides out on hover. Opens a chat with the number prefilled.
export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener"
      aria-label={`Message ${site.shortName} on WhatsApp`}
      className="group fixed bottom-5 right-5 z-40 flex h-14 items-center overflow-hidden rounded-full bg-whatsapp text-white shadow-[0_8px_24px_rgba(11,36,28,0.28)] transition-[background-color,transform] hover:bg-whatsapp-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber active:scale-95 md:bottom-7 md:right-7"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center">
        <WhatsApp className="h-7 w-7" />
      </span>
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap pr-0 font-display text-[15px] font-semibold uppercase tracking-[0.06em] transition-[max-width,padding] duration-300 ease-out group-hover:max-w-[12rem] group-hover:pr-5 group-focus-visible:max-w-[12rem] group-focus-visible:pr-5 md:inline-block">
        WhatsApp us
      </span>
    </a>
  );
}

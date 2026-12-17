import { site } from "@/content/site";
import { SocialIcon } from "./Footer";

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar connosco por WhatsApp"
      className="fixed right-5 bottom-5 z-40 hidden size-14 lg:grid place-items-center rounded-full bg-[#25d366] text-white shadow-xl shadow-black/20 transition-transform hover:scale-110"
    >
      <SocialIcon name="whatsapp" className="size-7" />
    </a>
  );
}

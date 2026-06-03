import { MessageCircle } from "lucide-react";
import Button from "../common/Button.jsx";

function WhatsAppButton({ href, label = "Order via WhatsApp", className }) {
  return (
    <Button
      className={className}
      href={href}
      rel="noreferrer"
      target="_blank"
      variant="primary"
    >
      <MessageCircle aria-hidden="true" size={18} />
      {label}
    </Button>
  );
}

export default WhatsAppButton;

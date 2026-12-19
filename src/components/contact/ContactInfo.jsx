import Icon from "@/components/common/Icon";
import CopyButton from "@/components/common/CopyButton";
import { siteConfig } from "@/data/site";

export default function ContactInfo() {
  return (
    <div className="cinfo rv" style={{ "--d": "0.2s" }}>
      <a href={`mailto:${siteConfig.email}`}>
        <Icon name="mail" />
        <div><small>Email</small>{siteConfig.email}</div>
        <CopyButton className="cpy" text={siteConfig.email}>Copy</CopyButton>
      </a>
      <a href={`tel:${siteConfig.phoneHref}`}>
        <Icon name="phone" />
        <div><small>Phone and WhatsApp</small>{siteConfig.phone}</div>
        <CopyButton className="cpy" text={siteConfig.phone}>Copy</CopyButton>
      </a>
      <div>
        <Icon name="pin" />
        <div><small>Studio</small>{siteConfig.address} · Working with clients worldwide</div>
      </div>
    </div>
  );
}

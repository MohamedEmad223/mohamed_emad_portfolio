import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { Section, STitle } from "./ui.jsx";

/* Contact details plus a form that opens a prefilled WhatsApp message. */
export function Contact({ L, formData, onFormChange, onSubmit }) {
  const [email, phone, place] = L.contactVals;
  const rows = [
    { Icon: Mail, href: `mailto:${email}`, val: email },
    { Icon: Phone, href: `tel:${phone}`, val: phone },
    { Icon: MapPin, val: place },
  ];
  const fields = [
    { name: "name", label: L.form.name, type: "text", auto: "name" },
    { name: "email", label: L.form.email, type: "email", auto: "email" },
    { name: "phone", label: L.form.phone, type: "tel", auto: "tel" },
  ];

  return (
    <Section id="contact" className="hot">
      <STitle>{L.contactTitle}</STitle>
      <div className="contact">
        <dl className="reach">
          {rows.map(({ Icon, href, val }, i) => (
            <div key={i}>
              <dt><Icon size={18} /> {L.contactLabels[i]}</dt>
              <dd>{href ? <a href={href} dir="ltr">{val}</a> : val}</dd>
            </div>
          ))}
        </dl>

        {/* Submits to WhatsApp via the parent's handler */}
        <form onSubmit={onSubmit}>
          <h3>{L.form.heading}</h3>
          {fields.map((f) => (
            <label key={f.name}>
              {f.label}
              <input
                name={f.name}
                type={f.type}
                autoComplete={f.auto}
                dir={f.name === "name" ? undefined : "ltr"}
                required
                value={formData[f.name]}
                onChange={onFormChange}
              />
            </label>
          ))}
          <button type="submit" className="btn send"><MessageCircle size={20} /> {L.form.send}</button>
        </form>
      </div>
    </Section>
  );
}

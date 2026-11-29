"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const subject = String(data.get("subject") || "Demande d'information");
    const message = String(data.get("message") || "");
    const body = `Bonjour NOVARYS,\n\n${message}\n\nNom : ${name}\nE-mail : ${email}`;
    window.location.href = `mailto:Rodriguesaossi96@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>Votre nom<input name="name" type="text" placeholder="Nom complet" required /></label>
      <label>Votre adresse e-mail<input name="email" type="email" placeholder="vous@exemple.com" required /></label>
      <label>Objet de votre demande<select name="subject" defaultValue="" required><option value="" disabled>Choisir un sujet</option><option>Développement web ou mobile</option><option>Infrastructures et réseaux</option><option>Transformation numérique</option><option>Solutions de gestion</option><option>Autre demande</option></select></label>
      <label>Votre message<textarea name="message" placeholder="Décrivez brièvement votre besoin..." rows={5} required /></label>
      <button type="submit">Préparer mon e-mail <span>↗</span></button>
      {sent && <p className="form-feedback" role="status">Votre application e-mail devrait s'ouvrir avec votre message prérempli. Vous pourrez le vérifier puis l'envoyer.</p>}
      <small className="form-privacy">Vos informations servent uniquement à répondre à votre demande.</small>
    </form>
  );
}

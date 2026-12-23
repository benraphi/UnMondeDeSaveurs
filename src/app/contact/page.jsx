import { contact } from '../../data/contact.js'

export const metadata = {
  title: 'Contact',
  description: 'Contacter Christophe Bonvalet, traiteur à Quesnoy-sur-Deûle dans le Nord : téléphone, email et adresse.'
}

export default function Contact () {
  return (
    <div className="content">
      <h1>Contact</h1>
      <p>
        {contact.name}<br />
        {contact.address}
      </p>
      <p>Portable : <a href={contact.phoneLink}>{contact.phone}</a></p>
      <p>Email : <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
    </div>
  )
}

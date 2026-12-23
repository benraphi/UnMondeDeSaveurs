import { contact } from '../data/contact.js'

export default function SiteFooter () {
  return (
    <footer className="site-footer">
      <p>
        Un monde de saveurs. {contact.name}. {contact.address}.
        Portable : <a href={contact.phoneLink}>{contact.phone}</a>.
        email : <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </p>
    </footer>
  )
}

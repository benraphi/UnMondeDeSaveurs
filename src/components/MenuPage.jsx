import PageBanner from './PageBanner.jsx'

// "Coq au vin : 17€ par personne." -> { name: "Coq au vin", amount: "17€", unit: " par personne" }
function splitPrice (text) {
  const match = text.match(/^(.*?)\s*:\s*(\d+(?:,\d+)?\s*€)([^:]*?)\.?$/)
  return match ? { name: match[1], amount: match[2], unit: match[3] } : { name: text }
}

function Dish ({ text }) {
  const { name, amount, unit } = splitPrice(text)
  return (
    <li className={amount && !unit ? 'amount-only' : undefined}>
      <span>{name}</span>
      {amount && <span className="price"><strong>{amount}</strong>{unit}</span>}
    </li>
  )
}

export default function MenuPage ({ menu }) {
  return (
    <>
      <PageBanner title={menu.title} image={menu.image} />
      <div className="content">
        {menu.intro && (
          <div className="intro">
            {menu.intro.map(line => <p key={line}>{line}</p>)}
          </div>
        )}
        {menu.sections.map((section, index) => (
          <section key={index}>
            {section.group && <h2 className="group">{section.group}</h2>}
            {section.title && <h3>{section.title}</h3>}
            {section.subtitle && <h4>{section.subtitle}</h4>}
            {section.items && (
              <ul className="dishes">
                {section.items.map(item => <Dish key={item} text={item} />)}
              </ul>
            )}
            {section.note && <p className="note">{section.note}</p>}
          </section>
        ))}
      </div>
    </>
  )
}

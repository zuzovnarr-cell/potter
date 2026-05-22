import './App.css'
import hermioneImage from './assets/hermione.jpg'
import dracoImage from './assets/draco.jpg'

const cards = [
  {
    image: hermioneImage,
    alt: 'Hermione Granger',
    name: 'Hermione Granger',
    actor: 'Emma Watson',
    gender: 'female',
    house: 'Gryffindor',
    wand: 'dragon heartstring',
    alive: 'yes',
  },
  {
    image: dracoImage,
    alt: 'Draco Malfoy',
    name: 'Draco Malfoy',
    actor: 'Tom Felton',
    gender: 'male',
    house: 'Slytherin',
    wand: 'unicorn tail-hair',
    alive: 'yes',
  },
  {
    image: hermioneImage,
    alt: 'Hermione Granger',
    name: 'Hermione Granger',
    actor: 'Emma Watson',
    gender: 'female',
    house: 'Gryffindor',
    wand: 'dragon heartstring',
    alive: 'yes',
  },
]

function App() {
  return (
    <main className="page-shell">
      <section className="hero">
        <h1>Harry Potter</h1>
        <p>View all characters from the Harry Potter universe</p>

        <form className="filters">
          <div className="field field-name">
            <label htmlFor="name">Name</label>
            <input id="name" type="text" placeholder="Hermione" />
          </div>

          <div className="field field-school">
            <label htmlFor="school">School</label>
            <select id="school" defaultValue="Choose one">
              <option>Choose one</option>
            </select>
          </div>
        </form>
      </section>

      <div className="divider" />

      <section className="cards">
        {cards.map((card, index) => (
          <article className="card" key={`${card.name}-${index}`}>
            <img src={card.image} alt={card.alt} />
            <div className="card-body">
              <h2>{card.name}</h2>
              <p>Actor: {card.actor}</p>
              <p>Gender: {card.gender}</p>
              <p>House: {card.house}</p>
              <p>Wand core: {card.wand}</p>
              <p>Alive: {card.alive}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

export default App

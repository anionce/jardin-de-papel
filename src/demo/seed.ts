import type { Book, LibrarySettings } from "@/lib/types"

// Public demo (`vite build --mode demo`): runs in the app's local mode (no Firebase, no login)
// and starts with a small sample library. Covers are filled in by the usual Open Library lookup.

const BOOKS_KEY = "biblioteca-books"
const SETTINGS_KEY = "biblioteca-settings"

type Sample = [title: string, author: string, year: number, genres: string[], read: boolean, person: string]

const SAMPLES: Sample[] = [
  ["Piranesi", "Susanna Clarke", 2020, ["Fantasía"], true, "Ana"],
  ["The Twyford Code", "Janice Hallett", 2022, ["Misterio"], true, "Ana"],
  ["The Appeal", "Janice Hallett", 2021, ["Misterio"], true, "Ana"],
  ["The Word Is Murder", "Anthony Horowitz", 2017, ["Misterio"], true, "Ana"],
  ["Magpie Murders", "Anthony Horowitz", 2016, ["Misterio"], false, "Ana"],
  ["In the Woods", "Tana French", 2007, ["Novela negra"], true, "Ana"],
  ["The Long Way to a Small, Angry Planet", "Becky Chambers", 2014, ["Ciencia ficción"], true, "Ana"],
  ["A Psalm for the Wild-Built", "Becky Chambers", 2021, ["Ciencia ficción"], false, "Ana"],
  ["The Lincoln Lawyer", "Michael Connelly", 2005, ["Thriller"], true, "Marc"],
  ["The Black Echo", "Michael Connelly", 1992, ["Thriller"], false, "Marc"],
  ["Rebecca", "Daphne du Maurier", 1938, ["Clásico", "Misterio"], true, "Ana"],
  ["Murder on the Orient Express", "Agatha Christie", 1934, ["Clásico", "Misterio"], true, "Marc"],
  ["La sombra del viento", "Carlos Ruiz Zafón", 2001, ["Novela"], true, "Marc"],
  ["Pedro Páramo", "Juan Rulfo", 1955, ["Clásico"], false, "Marc"],
  ["El infinito en un junco", "Irene Vallejo", 2019, ["Ensayo"], false, "Ana"],
  ["Mrs Dalloway", "Virginia Woolf", 1925, ["Clásico"], false, "Ana"],
]

const SETTINGS: LibrarySettings = { people: ["Ana", "Marc"], defaultPerson: "Ana" }

export const seedDemoLibrary = () => {
  try {
    if (localStorage.getItem(BOOKS_KEY)) return
    const now = Date.now()
    const books: Book[] = SAMPLES.map(([title, author, year, genres, read, person], i) => ({
      id: `demo-${i + 1}`,
      title,
      author,
      year,
      genres,
      read,
      person,
      createdAt: now - i * 86_400_000,
    }))
    localStorage.setItem(BOOKS_KEY, JSON.stringify(books))
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(SETTINGS))
  } catch {
    // Storage unavailable (private mode): the demo simply starts empty.
  }
}

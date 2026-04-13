// ESERCIZIO 1: USER 
class User {
  constructor(firstName, lastName, age, location) {
    this.firstName = firstName
    this.lastName = lastName
    this.age = age
    this.location = location

    console.log("Creato User:", this)
  }

  confrontaEta(altroUtente) {
    console.log("Confronto tra:", this.firstName, "e", altroUtente.firstName)

    if (this.age > altroUtente.age) {
      return `${this.firstName} è più vecchio di ${altroUtente.firstName}`
    } else if (this.age < altroUtente.age) {
      return `${this.firstName} è più giovane di ${altroUtente.firstName}`
    } else {
      return `${this.firstName} e ${altroUtente.firstName} hanno la stessa età`
    }
  }
}

// Test USER
document.getElementById("testUser").addEventListener("click", () => {
  console.log("Click su testUser")

  const user1 = new User("Alessio", "Moschetti", 23, "Milano")
  const user2 = new User("Ivan", "Proietti", 30, "Roma")

  const result = user1.confrontaEta(user2)

  console.log("Risultato confronto:", result)

  document.getElementById("userResult").textContent = result
})


// ESERCIZIO 2: PET 
class Pet {
  constructor(petName, ownerName, species, breed) {
    this.petName = petName
    this.ownerName = ownerName
    this.species = species
    this.breed = breed

    console.log("Creato Pet:", this)
  }

  stessoPadrone(altroPet) {
    console.log(`Controllo padrone tra ${this.petName} e ${altroPet.petName}`)

    return this.ownerName === altroPet.ownerName
  }
}

const form = document.getElementById("petForm")
const petList = document.getElementById("petList")

const pets = []

form.addEventListener("submit", function (e) {
  e.preventDefault()

  console.log("Submit form")

  const petName = document.getElementById("petName").value
  const ownerName = document.getElementById("ownerName").value
  const species = document.getElementById("species").value
  const breed = document.getElementById("breed").value

  console.log("Dati form:", { petName, ownerName, species, breed })

  const newPet = new Pet(petName, ownerName, species, breed)

  // Controllo stesso padrone
  pets.forEach(pet => {
    if (newPet.stessoPadrone(pet)) {
      console.log("Stesso padrone trovato:", pet)
      alert(`${newPet.petName} ha lo stesso padrone di ${pet.petName}`)
    }
  })

  pets.push(newPet)

  console.log("Array pets aggiornato:", pets)

  const li = document.createElement("li")
  li.textContent = `${petName} (${species}) - Padrone: ${ownerName}`
  petList.appendChild(li)

  console.log("Pet aggiunto alla lista DOM")

  form.reset()
})
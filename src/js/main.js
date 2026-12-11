// Import our custom CSS
import '../scss/styles.scss'
import { scoreanimal } from './agricola'

const form = document.getElementById('scoring')

const onchange = (event) => {
  const scores = {p1: 0, p2: 0, p3: 0, p4: 0}
  const data = new FormData(event.currentTarget)

  data.forEach((value, key) => {
    const [player, animal] = key.split('-')
    const count = parseInt(value, 10)
    const score = scoreanimal(animal, count)

    scores[player] += score
  })

  Object.entries(scores).forEach(([player, score]) => {
    const scoreElement = document.querySelector(`.score-${player}`)
    scoreElement.textContent = score
  })

}

form.addEventListener('change', onchange)
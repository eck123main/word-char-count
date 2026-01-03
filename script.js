const textInput = document.getElementById('textInput')
const charCount = document.getElementById('charCount')
const wordCount = document.getElementById('wordCount')

textInput.addEventListener('input', () => { // listen for actions from textarea
  const text = textInput.value // curr text the user types
  charCount.textContent = text.length // number of characters to updaate char count

  // Words
  const words = text.trim().split(/\s+/) // split into word and ignores extra spaces
  let count
    if (text.trim() === '') {
    count = 0
    } else {
    count = words.length
    }
    wordCount.textContent = count
})

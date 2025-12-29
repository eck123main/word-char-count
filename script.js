const textInput = document.getElementById('textInput')
const charCount = document.getElementById('charCount')
const wordCount = document.getElementById('wordCount')

textInput.addEventListener('input', () => {
  const text = textInput.value

  
  charCount.textContent = text.length

  // Words
  const words = text.trim().split(/\s+/)
  let count
    if (text.trim() === '') {
    count = 0
    } else {
    count = words.length
    }
    wordCount.textContent = count
})

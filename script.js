// duplicate the icons so the loop has no gap
const langs = document.querySelector('.langs div')
langs.innerHTML += langs.innerHTML

for (const el of document.querySelectorAll('.nums b')) {
  const text = el.textContent
  const total = parseInt(text)
  let n = 0

  const timer = setInterval(() => {
    el.textContent = text.replace(total, n)
    if (n++ >= total) clearInterval(timer)
  }, 1500 / total)
}

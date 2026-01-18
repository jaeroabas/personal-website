// Fade-in animation
const faders = document.querySelectorAll('.fade');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});

faders.forEach(f => observer.observe(f));

// Quote search
function searchQuotes() {
  const input = document.getElementById('search').value.toLowerCase();
  const quotes = document.querySelectorAll('#quotes blockquote');

  quotes.forEach(q => {
    q.style.display = q.textContent.toLowerCase().includes(input)
      ? "block"
      : "none";
  });
}

const yes = document.getElementById('yes');
const no = document.getElementById('no');
const header = document.getElementById('header')
const ctn = document.getElementById('container')
const jsConfetti = new JSConfetti()

yes.addEventListener('click', () => {

  jsConfetti.addConfetti({
    emoji: ['🌈', '⚡️', '💥', '✨', '💫', '🌸'],
  });
  
  ctn.innerHTML = `
    <h1>Yay! 🎉</h1>
    <h1 id="header">You made <em>my day ❤️</em></h1>
    <h1>I will see you <em>tomorrow for a date 😏</em></h1>
  `
})

no.addEventListener('mouseenter', () => {
  flipper()
})

function flipper() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  no.style.transform = `translate(${x}px, ${y}px)`;
  header.innerHTML = '<p>nahhhh you cannot say <em> no this time😈 </em></p>'
}
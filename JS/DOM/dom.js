const form = document.getElementById('post-form')
form.addEventListener('submit', function(e) {
  e.preventDefault()

  const title = document.getElementById('title')
  const content = document.getElementById('content')

  getDiv = document.getElementById('posts')
  createh2 = document.createElement('h2')
  createP = document.createElement('p')

  createh2.innerHTML = title.value
  createP.innerHTML = content.value

  getDiv.append(createh2, createP)

  if (getDiv.children.length > 6) {
    getDiv.removeChild(getDiv.children[0])
    getDiv.removeChild(getDiv.children[0])
  }

  title.value = ""
  content.value = ""
})

const posts = document.getElementById('posts')

posts.addEventListener('mouseover', function() {
  posts.style.backgroundColor = 'yellow'
})

posts.addEventListener('mouseleave', function() {
  posts.style.backgroundColor = '#fff';
})
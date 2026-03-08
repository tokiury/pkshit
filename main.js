fetch("posts/posts.json")
.then(res=>res.json())
.then(posts=>{

let container = document.getElementById("posts")

posts.forEach(post=>{

let div = document.createElement("div")

div.className="post-card"

div.innerHTML = `
<h2>
<a href="posts/${post.file}">
${post.title}
</a>
</h2>

<p>${post.excerpt}</p>

<small>${post.date}</small>
`

container.appendChild(div)

})

})
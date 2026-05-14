const API = "http://localhost:5000/api/posts";

/* LOAD POSTS - CLEAN RENDER */
async function loadPosts() {
  const res = await fetch(API);
  const data = await res.json();

  const postsDiv = document.getElementById("posts");

  // HARD RESET (VERY IMPORTANT)
  postsDiv.innerHTML = "";

  for (let i = 0; i < data.length; i++) {
    const post = data[i];

    const div = document.createElement("div");

    div.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.content}</p>

      <input id="c-${post._id}" placeholder="Add comment">
      <button onclick="addComment('${post._id}')">Comment</button>

      <div>
        ${(post.comments || []).map(c => `
          <p>💬 ${c.user}: ${c.text}</p>
        `).join("")}
      </div>

      <hr>
    `;

    postsDiv.appendChild(div);
  }
}

/* CREATE POST */
async function createPost() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content })
  });

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";

  loadPosts();
}

/* ADD COMMENT */
async function addComment(id) {
  const input = document.getElementById("c-" + id);

  await fetch(`${API}/${id}/comment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user: "User",
      text: input.value
    })
  });

  input.value = "";
  loadPosts();
}

/* START ONLY ONCE */
window.onload = () => {
  loadPosts();
};
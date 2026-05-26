const newDiscussionForm = document.getElementById("newDiscussionForm");
const newDiscussionText = document.getElementById("newDiscussionText");
const discussionList = document.getElementById("discussionList");

const getCurrentUserName = () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  return user && user.namaLengkap ? user.namaLengkap : "Anda";
};

const formatTime = () => "Baru saja";

const createReplyMessage = (text) => {
  const replyWrapper = document.createElement("div");
  replyWrapper.className = "reply-message";

  const meta = document.createElement("div");
  meta.className = "reply-meta";
  meta.innerHTML = `<span>${getCurrentUserName()}</span><span>${formatTime()}</span>`;

  const messageText = document.createElement("div");
  messageText.textContent = text;

  replyWrapper.appendChild(meta);
  replyWrapper.appendChild(messageText);
  return replyWrapper;
};

const createDiscussionCard = ({ author, time, text }) => {
  const card = document.createElement("article");
  card.className = "discussion-card";
  card.innerHTML = `
    <div class="discussion-header">
      <div class="discussion-author">
        <div>
          <h3>${author}</h3>
          <p>${time}</p>
        </div>
      </div>
    </div>
    <p class="discussion-text">${text}</p>
    <form class="discussion-action reply-form">
      <input type="text" class="reply-input" placeholder="Berikan balasan Anda.." autocomplete="off" />
      <button type="submit" class="reply-button"><i class="fa-solid fa-paper-plane"></i></button>
    </form>
    <div class="reply-list"></div>
  `;
  return card;
};

newDiscussionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = newDiscussionText.value.trim();

  if (!text) {
    newDiscussionText.focus();
    return;
  }

  const card = createDiscussionCard({
    author: getCurrentUserName(),
    time: formatTime(),
    text,
  });

  discussionList.prepend(card);
  newDiscussionText.value = "";
});

discussionList.addEventListener("submit", (event) => {
  if (!event.target.classList.contains("reply-form")) {
    return;
  }

  event.preventDefault();
  const form = event.target;
  const input = form.querySelector(".reply-input");
  const value = input.value.trim();

  if (!value) {
    input.focus();
    return;
  }

  const replyList = form.nextElementSibling;
  if (replyList && replyList.classList.contains("reply-list")) {
    replyList.appendChild(createReplyMessage(value));
  }

  input.value = "";
});

// Ensure the reply forms can submit when Enter is pressed
discussionList.addEventListener("keypress", (event) => {
  if (event.target.classList.contains("reply-input") && event.key === "Enter") {
    event.preventDefault();
    event.target.closest(".reply-form")?.requestSubmit();
  }
});

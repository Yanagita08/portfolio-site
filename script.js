let allWorks = [];

// data.json読込
fetch("data.json")
  .then(response => response.json())
  .then(data => {

    allWorks = data;

    displayWorks(data);

  })
  .catch(error => {

    console.error(
      "data.json読込エラー:",
      error
    );

  });


// ギャラリー表示
function displayWorks(data) {

  const gallery =
    document.getElementById(
      "gallery-container"
    );

  if (!gallery) return;

  gallery.innerHTML = "";

  data.forEach(work => {

    gallery.innerHTML += `

      <div class="gallery-item">

        <img
          src="${work.image}"
          alt="${work.title}"
          data-title="${work.title}"
          data-category="${work.category}">

        <h3>${work.title}</h3>

        <p>${work.category}</p>

      </div>

    `;

  });

}


// カテゴリ絞り込み
function filterWorks(category) {

  if (category === "all") {

    displayWorks(allWorks);

    return;

  }

  const filtered =
    allWorks.filter(work =>
      work.category === category
    );

  displayWorks(filtered);

}


// 検索機能
function searchWorks() {

  const keyword =
    document
      .getElementById("searchBox")
      .value
      .toLowerCase();

  const filtered =
    allWorks.filter(work =>

      work.title
        .toLowerCase()
        .includes(keyword)

    );

  displayWorks(filtered);

}


// ローディング画面非表示
window.onload = () => {

  const loading =
    document.getElementById(
      "loading"
    );

  if (loading) {

    loading.style.display =
      "none";

  }

};


// モーダル取得
const workModal =
  document.getElementById(
    "work-modal"
  );

const workImage =
  document.getElementById(
    "work-image"
  );

const workTitle =
  document.getElementById(
    "work-title"
  );

const workDescription =
  document.getElementById(
    "work-description"
  );


// 作品クリック
document.addEventListener(
  "click",
  (e) => {

    if (
      e.target.matches(
        ".gallery-item img"
      )
    ) {

      workModal.style.display =
        "flex";

      workImage.src =
        e.target.src;

      workTitle.textContent =
        e.target.dataset.title;

      workDescription.textContent =
        e.target.dataset.category;

    }

  }
);


// モーダル閉じる
const closeButton =
  document.getElementById(
    "close-modal"
  );

if(closeButton){

  closeButton.addEventListener(
    "click",
    () => {

      workModal.style.display =
        "none";

    }
  );

}


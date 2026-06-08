console.log("Portfolio Start");

const modal =
document.getElementById("modal");

const modalImg =
document.getElementById("modal-img");

const images =
document.querySelectorAll(".gallery img");
const gallery =
document.getElementById(
"gallery-container"
);

fetch("data.json")

.then(response =>
response.json())

.then(data => {

data.forEach(work => {

const item =
document.createElement("div");

item.classList.add(
"gallery-item"
);

item.innerHTML = `

<img
src="${work.image}"
data-category="${work.category}"
alt="${work.title}">

<h3>
${work.title}
</h3>

<p>
${work.description}
</p>

`;

gallery.appendChild(item);

});

});
window.onload = () => {

document
.getElementById("loading")
.style.display = "none";

};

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

document.addEventListener(
"click",
(e)=>{

if(
e.target.matches(
".gallery-item img"
)
){

workModal.style.display =
"flex";

workImage.src =
e.target.src;

workTitle.textContent =
e.target.alt;

workDescription.textContent =
"作品詳細";

}

});

document
.getElementById(
"close-modal"
)
.addEventListener(
"click",
()=>{

workModal.style.display =
"none";

});
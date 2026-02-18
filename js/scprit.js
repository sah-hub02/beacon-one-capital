const avatars = document.querySelectorAll(".avatar");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

const text = document.getElementById("testimonialText");
const name = document.getElementById("testimonialName");
const role = document.getElementById("testimonialRole");


const testimonials = [
{
text:"I was planning on doing a DIY project at home since I had more time now days and didn't want people visiting my home.",
name:"Rita Brown",
role:"VP Marketing at Bowl"
},
{
text:"Amazing service and professional team. Highly recommended!",
name:"John Smith",
role:"CEO Tech Corp"
},
{
text:"They helped transform my business space beautifully.",
name:"Amanda Lee",
role:"Interior Consultant"
},
{
text:"Very smooth process and great communication.",
name:"David Roy",
role:"Entrepreneur"
},
{
text:"Excellent support and quality work delivered.",
name:"Sara Khan",
role:"Project Manager"
}
];


let index = 2;

function updateTestimonial(){
avatars.forEach(a => a.classList.remove("active"));
avatars[index].classList.add("active");

text.textContent = testimonials[index].text;
name.textContent = testimonials[index].name;
role.textContent = testimonials[index].role;
}


nextBtn.onclick = ()=>{
index = (index + 1) % testimonials.length;
updateTestimonial();
};

prevBtn.onclick = ()=>{
index = (index - 1 + testimonials.length) % testimonials.length;
updateTestimonial();
};

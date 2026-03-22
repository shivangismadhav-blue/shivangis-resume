const text = [

"Finance Student",

"Analytics Enthusiast",

"CFA Aspirant",

"Future Consultant"

]

let count = 0

let index = 0

let currentText = ""

let letter = ""



function type(){

if(count === text.length){

count = 0

}



currentText = text[count]

letter = currentText.slice(0, ++index)



document.querySelector(".typing").textContent = letter



if(letter.length === currentText.length){

count++

index = 0

}



setTimeout(type,100)

}



type()



document.querySelectorAll("a").forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault()

document.querySelector(this.getAttribute("href"))

.scrollIntoView({

behavior:"smooth"

})

})

})

const introObserver = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show")

}

})

})


document.querySelectorAll(".hidden-slide").forEach(el => {

introObserver.observe(el)

})
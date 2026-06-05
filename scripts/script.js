let openModal =document.querySelector(".open-modal");
let clossModal =document.querySelector(".closs-modal");
let modalWrapper =document.querySelector(".modal-wrapper");

console.log(openModal);
console.log(clossModal);
console.log(modalWrapper);

openModal.addEventListener("click", function(){
    modalWrapper.style.display = "flex";
});

clossModal.addEventListener("click", function(){
    modalWrapper.style.display = "none";
});
modalWrapper.addEventListener("click", function(){
	if(event.target=== modalWrapper){
    modalWrapper.style.display = "none";
	}
});

let tabs=document.querySelectorAll(".tab");
let contents=document.querySelectorAll(".content");
console.log(tabs);
console.log(contents);

for (let tab of tabs){
	tab.addEventListener("click", jalynka);
}

function jalynka (event){
	//console.log (event.target);
	let activeTab=event.target;
	
	for (let tab of tabs){
		tab.classList.remove("active");
	}
	activeTab.classList.add("active");
let target = activeTab.getAttribute("data-target");
for (let content of contents){
	content.style.display = "none"; //приховуємо
	let id=content.getAttribute("data-id")
	if(target===id){
		content.style.display = "flex";
	}
}
}
let slides=document.querySelectorAll(".slide");
let dots=document.querySelectorAll(".dot");
let nextSlider=document.querySelector(".nextSlider");
let prevSlider=document.querySelector(".prevSlider");

// console.log(slides);
// console.log(dots);
// console.log(nextSlider);
// console.log(prevSlider);

let number = 0;

function hator(n){
	if(n===4){
		number = 0;
	}
	if(n===-1){
		number = 3;
	}
	
	
	
	for(let i=0; i<=3;i=i+1){ 
	    slides[i].style.display= "none";
		dots[i].classList.remove("active");
	}
	slides[number].style.display= "block" //показуємо слайд
	dots[number].classList.add("active");
}
		
hator(number)

nextSlider.addEventListener("click", function(){
	number=number+1
	hator(number)
	
});
prevSlider.addEventListener("click", function(){
	number=number-1
	hator(number)
	
});


































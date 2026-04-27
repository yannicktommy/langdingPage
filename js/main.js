const burger = document.querySelector('.icon')
const menu = document.querySelector('.menu')

burger.addEventListener('click',()=>{

menu.classList.toggle('active')
if(menu.classList.contains('active')){

    burger.setAttribute('name','close-outline')

}
else{

burger.setAttribute('name','menu-outline')

}

})

// const option = {

// root:null,
// rootMargin: '50px',
// threshold:.1


// }
const ratio =.1
// const handle = (e)=>{
//    console.log(e)
//     e.forEach(element => {
//         console.log(element)
//         if(element.isIntersecting> ratio){
//     element.target.classList.add('visible')
   
// } else{
//        element.target.classList.remove('visible')  
//     }
//     });


// }

// const observer = new IntersectionObserver(handle,option)
// observer.observe(document.querySelector('.reveal'))
const options = {

root:null,
rootMargin: '0px',
threshold:.1


}
const ratios =.1
const handl = (e)=>{
   console.log(e)
    e.forEach(element => {
        console.log(element)
        if(element.isIntersecting> ratio){
    element.target.classList.add('visibl')
   //observerv.unobserve(element.target)
} else{
       element.target.classList.remove('visibl')  
    }
    });


}

const observerv = new IntersectionObserver(handl,options)
document.querySelectorAll('[class*="reval-"]').forEach(e=>{   //En français ça donne : "sélectionne tous les éléments dont la classe contient le mot reval-"
   // Donc il va cibler n'importe quel élément qui a reval- quelque part dans son nom de classe :
observerv.observe(e)

})

const option2 ={

    root:null,
    rootMargin:'0px',
    threshold:.1
}
const call = (e)=>{
e.forEach(element=>{
    if(element.isIntersecting>.1){
    element.target.classList.add('gauche-visible')

    }else{
        element.target.classList.remove('gauche-visible')
    }
})

}
const observer1 = new IntersectionObserver(call,option2)
document.querySelectorAll('.gauche').forEach(e=>{
observer1.observe(e)

})
const option3 ={

    root:null,
    rootMargin:'0px',
    threshold:.1
}
const call1 = (e)=>{
e.forEach(element=>{
    if(element.isIntersecting>.1){
    element.target.classList.add('droite-visible')

    }else{
        element.target.classList.remove('droite-visible')
    }
})

}
const observer2 = new IntersectionObserver(call1,option3)
document.querySelectorAll('.droite').forEach(e=>{
observer2.observe(e)

})
const option4 ={

    root:null,
    rootMargin:'0px',
    threshold:.1
}

const call2 = (e)=>{
e.forEach(element=>{
    if(element.isIntersecting>.1){
    element.target.classList.add('haut-visible')

    }else{
        element.target.classList.remove('haut-visible')
    }
})

}
const observer3 = new IntersectionObserver(call2,option4)
document.querySelectorAll('.haut').forEach(e=>{
observer3.observe(e)

})
const option5 ={

    root:null,
    rootMargin:'0px',
    threshold:.1
}

const call3 = (e)=>{
e.forEach(element=>{
    if(element.isIntersecting>.1){
    element.target.classList.add('propos-visible')

    }else{
        element.target.classList.remove('propos-visible')
    }
})

}
const observer4 = new IntersectionObserver(call3,option5)
document.querySelectorAll("[class*='propos-']").forEach(e=>{
observer4.observe(e)

})
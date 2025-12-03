
let lista = document.querySelectorAll('.item')
let vai = document.getElementById('vai')
let volta = document.getElementById('volta')

let contagem = lista.length //3 0.1.2
let active = 0

vai.onclick = () => {
    let activeOld = document.querySelector('.active')
    activeOld.classList.remove('active')

    active = active >= contagem -1 ? 0 : active + 1
    lista[active].classList.add('active')
    
}

volta.onclick = () =>{
    let activeOld = document.querySelector('.active')
    activeOld.classList.remove('active')

    active = active <= 0 ? contagem -1 : active - 1
    lista[active].classList.add('active')
}
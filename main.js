const selector = document.getElementById("fruits")
fruits.forEach(obj => selector.innerHTML += (`<option value = "${obj.id}"> ${obj.name} </option>`))
shownone = ()=>document.querySelector(".content").innerHTML='<img src="img/fruits.webp" alt="">'
shownone()
const selectItem = (obj) => {
    if (obj.value!=0){
    let selectedfruit = fruits.find(i => i.id == obj.value)
    let content = document.querySelector(".content")
    content.innerHTML=""
    
    let desc = document.createElement("p")
    desc.innerHTML = selectedfruit.descr
    let name = document.createElement("h2")
    name.innerHTML = selectedfruit.name
    let descdiv = document.createElement("div")
    descdiv.classList.add("textbox")
    let imgdiv = document.createElement("div")
    imgdiv.classList.add("image-container")
    descdiv.appendChild(name)
    descdiv.appendChild(desc)
    
    imgdiv.style.backgroundImage = `url(./img/${selectedfruit.image})`
    content.appendChild(imgdiv)
    content.appendChild(descdiv)
    return
    }
    shownone()
    
    
}
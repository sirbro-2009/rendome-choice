//بسم الله الرحمن الرحيم
let $ = document
//
let textValue = $.getElementById("textValue")
let theStart = $.getElementById("theStart")
let theChoice = $.getElementById("theChoice")
let reDOit = $.getElementById("reDOit")
let counter = $.getElementById("counter")
let sound = $.getElementById("theSound")
let winerSOund = $.getElementById("winerSOund")
let i = -30
theStart.onclick = ()=>{
if(textValue.value.length> 0){
let theValue = (textValue.value)
let theArray = theValue.split("\n")
if(theArray.length === 1){
alert("you enter a one item!")
location.reload()
}
else{

let interva  = setInterval(() => {
let rendom = parseInt(Math.random()*theArray.length)
sound.play()
theChoice.value = `choice is\n ${theArray[rendom]}`
++i

if(i === 0){
    clearInterval(interva)
    theChoice.value = `finale choice is\n ${theArray[rendom]}`
    reDOit.style.display = 'block'
    scroll(100,100)
    scrollBy({
        bottom:100,
        behavior:"smooth",
    })
    i = -30
    theChoice.style.transform  = "scale(1.2)"
    theChoice.style.color = "red"
    theChoice.style.fontSize = "45px"
    theStart.style.display = "none"
    winerSOund.play()
}
counter.textContent = `${i>0?i:i*-1}`
}, 250);

}
}
else{
    alert("you dont enter any think")
    location.reload()
}
}
reDOit.onclick = ()=>{
location.reload()
}
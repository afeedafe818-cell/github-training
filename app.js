
function changeclr(){
    let r=Math.floor(Math.random()*256)
    let g=Math.floor(Math.random()*256)
let b=Math.floor(Math.random()*256)

 let clr=`rgb(${r},${g},${b})`
 document.body.style.backgroundColor=clr
}
changeclr()
setInterval(changeclr,1000)

console.log('app worki');

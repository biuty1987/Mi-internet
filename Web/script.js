// Mostrar herramienta

function mostrar(id){

document.querySelectorAll(".tool").forEach(el=>{

el.style.display="none"

})

document.getElementById(id).style.display="block"

}



// WEBP a JPG

let webpFile

function cargarWebp(e){

webpFile=e.target.files[0]

let preview=document.getElementById("previewWebp")

preview.src=URL.createObjectURL(webpFile)

document.getElementById("btnWebp").disabled=false

}



function convertirWebp(){

let img=new Image()

img.src=URL.createObjectURL(webpFile)

img.onload=function(){

let canvas=document.createElement("canvas")

canvas.width=img.width

canvas.height=img.height

canvas.getContext("2d").drawImage(img,0,0)

let link=document.getElementById("descargarWebp")

link.href=canvas.toDataURL("image/jpeg")

link.download="imagen.jpg"

link.innerText="Descargar JPG"

}

}



// JPG a PNG

let jpgFile

function cargarJpg(e){

jpgFile=e.target.files[0]

let preview=document.getElementById("previewJpg")

preview.src=URL.createObjectURL(jpgFile)

document.getElementById("btnJpg").disabled=false

}



function convertirJpg(){

let img=new Image()

img.src=URL.createObjectURL(jpgFile)

img.onload=function(){

let canvas=document.createElement("canvas")

canvas.width=img.width

canvas.height=img.height

canvas.getContext("2d").drawImage(img,0,0)

let link=document.getElementById("descargarJpg")

link.href=canvas.toDataURL("image/png")

link.download="imagen.png"

link.innerText="Descargar PNG"

}

}



// COMPRESOR

let compFile

function cargarComp(e){

compFile=e.target.files[0]

let preview=document.getElementById("previewComp")

preview.src=URL.createObjectURL(compFile)

document.getElementById("btnComp").disabled=false

}



function comprimir(){

let img=new Image()

img.src=URL.createObjectURL(compFile)

img.onload=function(){

let canvas=document.createElement("canvas")

canvas.width=img.width

canvas.height=img.height

canvas.getContext("2d").drawImage(img,0,0)

let link=document.getElementById("descargarComp")

link.href=canvas.toDataURL("image/jpeg",0.5)

link.download="comprimido.jpg"

link.innerText="Descargar imagen"

}

}



// REDIMENSIONAR

let resizeFile

function cargarResize(e){

resizeFile=e.target.files[0]

let preview=document.getElementById("previewResize")

preview.src=URL.createObjectURL(resizeFile)

document.getElementById("btnResize").disabled=false

}



function resize(){

let w=document.getElementById("ancho").value

let h=document.getElementById("alto").value



let img=new Image()

img.src=URL.createObjectURL(resizeFile)

img.onload=function(){

let canvas=document.createElement("canvas")

canvas.width=w

canvas.height=h

canvas.getContext("2d").drawImage(img,0,0,w,h)

let link=document.getElementById("descargarResize")

link.href=canvas.toDataURL("image/jpeg")

link.download="resize.jpg"

link.innerText="Descargar imagen"

}

}
let v1=false
let v2=false
let v3=false
let v4=false
let v5=false

function toggle1(){

if(v1==false){

document.getElementById("r1").innerHTML =
"Imbalanced-learn es una librería de Python usada en machine learning cuando un dataset tiene muchas muestras de una clase y pocas de otra."

v1=true

}else{

document.getElementById("r1").innerHTML=""
v1=false

}

}

function toggle2(){

if(v2==false){

document.getElementById("r2").innerHTML =
"Sirve para balancear datasets. Esto mejora el entrenamiento de los modelos de machine learning."

v2=true

}else{

document.getElementById("r2").innerHTML=""
v2=false

}

}

function toggle3(){

if(v3==false){

document.getElementById("r3").innerHTML =
"Se instala usando pip en Python:<br><br>pip install imbalanced-learn"

v3=true

}else{

document.getElementById("r3").innerHTML=""
v3=false

}

}

function toggle4(){

if(v4==false){

document.getElementById("r4").innerHTML =
"Antes del balanceo:<br>Clase A: 90 datos<br>Clase B: 10 datos<br><br>Después del balanceo:<br>Clase A: 90 datos<br>Clase B: 90 datos"

v4=true

}else{

document.getElementById("r4").innerHTML=""
v4=false

}

}

function toggle5(){

if(v5==false){

document.getElementById("r5").innerHTML =
"from imblearn.over_sampling import SMOTE<br><br>sm = SMOTE()<br>X_res, y_res = sm.fit_resample(X, y)"

v5=true

}else{

document.getElementById("r5").innerHTML=""
v5=false

}

}
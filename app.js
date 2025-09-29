var mytext = document.getElementById("inputresult")

function ClearAll(){    
    mytext.value=""
}

function getvalue(value){
    // input.disabled = true;
    mytext.value = mytext.value + value;
}


function sqval(){
    mytext.value = mytext.value * mytext.value
}

function clrdata(){
    mytext.value = mytext.value.slice(0,-1);
    // if (mytext.value==""){
    //     mytext.value = 0
    // }
}

function sign(){
    mytext.value = mytext.value * -1
}

function sqrroot(){
    mytext.value = Math.sqrt(mytext.value)
}

function exp(){
    mytext.value = 1 / mytext.value
}

function equal(){

  mytext.value = eval(mytext.value);
}
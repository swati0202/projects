let input = document.getElementById("display");
let buttons=document.querySelectorAll("button");

let str="";
for(let i=0; i<buttons.length; i++){
    let buttonsElement = buttons[i];
    buttonsElement.addEventListener('click', (e) => {
        let innerHTML=e.target.innerHTML;
        if(innerHTML ==='AC'){
            str='';
            input.value=str;
        }else if(innerHTML ==='DEL' ){
            str =str.substring(0, str.length-1);
            input.value=str;

        }else if(innerHTML === '='){
            str = eval(str);
            input.value=str;
        }else{
            str+=innerHTML;
            input.value=str;
        }
    });
}
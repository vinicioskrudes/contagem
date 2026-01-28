// function f1 (){
//     console.log("essa função primeiro")
// };
// function f2 (){
//     setTimeout(() => {console.log("essa função segundo"), 2000});
// };
// function f3 (){
//     console.log("essa função terceiro")
// };
// f1();
// f2();
// f3();

// const nome = "Joyce";
// const profissao = "estudante";

// console.log()
////////////////////////////////////////////////////////////////
// function mostrarHora(){
//     let data = new Date();
//     return data.toLocaleDateString('pt-br',{
//         hour12: false
//     });
// }

// const timer = setInterval(() => {

//     console.log(mostrarHora()) },1000);

// setTimeout(() => {
//     clearInterval(timer);
//     console.log('finalizado!!')
// }, 5000)
///////////////////////////////////////////////////////////////

let contador = 10;
const intervalId = setInterval(() => {
    console.log(`${contador--}`);
    if (contador < 0){
        clearInterval(intervalId);
        console.log("O tempo acabou!!!")
    }
}, 1000);
















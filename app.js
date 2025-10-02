let nomedoPaciente = "Lucca"
alturaPaciente = 1.95,
pesoPaciente = 40.
resultado = pesoPaciente / (alturaPaciente*alturaPaciente)

//console.log("O Paciente" + nomedoPaciente + "possui um IMC de: " + resultado.toFixed(1))

if(resultado < 18,5){
    console.log("O Paciente" + nomedoPaciente + "possui um IMC de: " + resultado.toFixed(1) + "e está baixo do peso")
} else if (resultado >= 18.5 && resultado <= 24.9){
    console.log("O Paciente" + nomedoPaciente + "possui um IMC de: " + resultado.toFixed(1) + "e está peso normal")
        
} else{
    console.log("O Paciente" + nomedoPaciente + "possui um IMC de: " + resultado.toFixed(1) + "e está com sobre peso")
}
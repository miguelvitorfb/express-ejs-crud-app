const fs = require('fs')
const path = require('path')

fs.mkdir(path.join(__dirname,"/test"),(error)=>{
    if(error){
        return console.log("Erro:", error)
    }
    console.log("Pasta criada com sucesso")
})

//Criar um arquivo
fs.writeFile(path.join(__dirname,"/test", "test.txt"),"Hello Node!",(error)=>{
    if(error){
        console.log(`Erro: ${error}`)
    } 
    console.log("Arquivo criado com sucesso");
    //Adicionar algo ao arquivo 
fs.appendFile(path.join(__dirname,"/test", "test.txt")," Hello World!",(error)=>{
    if(error){
        console.log(`Erro: ${error}`)
    } 
    console.log("Arquivo criado com sucesso")  
});
//Ler arquivos
fs.readFile(path.join(__dirname,'/test','test.txt'),'utf-8',(error,data)=>{
    if(error){
        return console.log('Erro: ', error)
    }
    console.log(data)
})
}

)
  
 


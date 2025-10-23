const {question: prompt} = require("readline-sync")

let biblioteca ={ livros:[
    {titulo: "Harry Potter e a Pedra Filosofal", autor: "J.K. Rowling", ano: 1997},
    {titulo: "Harry Potter e a Camara Secreta", autor: "J.K. Rowling", ano: 1998},
    {titulo: "Cronicas de de gelo e fogo", autor: "George R. R. Martin", ano: 1996},
],
     adicionar: function(){
        let novolivro ={
            titulo: prompt('Digite o titulo do livro: '),
            autor: prompt('Digite o nome do autor: '),
            ano: prompt('Digite o ano de publicação: ')
        }
        this.livros.push(novolivro);
        },
        buscar: function(){
            pesquisaLivro = prompt('Digite o titulo do livro que deseja encontrar: ')
            let livroencontrado = this.livros.find(livro => livro.titulo === pesquisaLivro);
            if(livroencontrado){

                console.log("Voce encontrou o Livro: " + livroencontrado.titulo);
            }else{
                console.log("Livro não encontrado");
            }
},
        listar: function(){
            lista = console.log("Lista de livros: ");
            this.livros.forEach(livro => console.log(livro.titulo));
            },
        calculoMediaAnos: function(){
            let soma = this.livros.reduce((acumulador, livro) => acumulador + livro.ano, 0);
            let media = soma / this.livros.length;
            console.log("A média de anos dos livros é: " + media);
        }        
 }
 biblioteca.adicionar();
 biblioteca.buscar();
 biblioteca.listar();
 biblioteca.calculoMediaAnos();
 console.log(biblioteca);
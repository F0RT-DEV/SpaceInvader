const canvas = document.querySelector("canvas")//Primeiro estamos selecionando a tag canvas la no html
const ctx = canvas.getContext("2d")//aqui você está pedindo para o navegador um conjunto de ferramentas de pintura para desenhar no canvas

canvas.width = innerWidth //esse innerWidth faz o canvas ocupar 100% da largura do navehador
canvas.height = innerHeight

// ctx.fillStyle ="red"preparando a ferramenta de pintura
// ctx.fillRect(0,0,100,100)aqui estamos execultando o metodo para desenhar dentro do canvas
//aqui entendemos como funcionar a parte de desenhar no canvas atraves do ctx, mas vamos utilizar a pasta classe 
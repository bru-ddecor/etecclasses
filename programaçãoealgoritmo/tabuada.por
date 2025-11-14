programa {
  funcao inicio() {
    inteiro num, result, cont

    escreva("Digite um número para ver a tabuada: ")
    leia(num)

  
    para (cont = 1; cont <= 10; cont++)

    {
      result = num * cont
      escreva(num, " X ", cont, " = ", result, "\n" )
    }
  }
}

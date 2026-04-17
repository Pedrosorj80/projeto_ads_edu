function calcular() {
  // 1. ENTRADA DE DADOS
  // Buscamos os valores nos campos do HTML e convertemos de "texto" para "número decimal"
  const numero1 = parseFloat(document.getElementById('n1').value);
  const numero2 = parseFloat(document.getElementById('n2').value);
  const operacao = document.getElementById('op').value;
  
  // Criamos uma variável vazia para guardar o resultado final
  let resultadoFinal = '';

  // 2. VALIDAÇÃO
  // Verificamos se algum dos campos está vazio ou contém letras (isNaN = Is Not a Number)
  if (isNaN(numero1) || isNaN(numero2)) {
    resultadoFinal = 'Por favor, digite os dois números.';
  } 
  
  // 3. PROCESSAMENTO (Lógica de escolha)
  else {
    // Verificamos qual operação foi selecionada no menu
    if (operacao === '+') {
      resultadoFinal = numero1 + numero2;
    } 
    else if (operacao === '-') {
      resultadoFinal = numero1 - numero2;
    } 
    else if (operacao === '*') {
      resultadoFinal = numero1 * numero2;
    } 
    else if (operacao === '/') {
      // Regra de negócio: Em ADS, sempre tratamos o erro de divisão por zero
      if (numero2 !== 0) {
        resultadoFinal = numero1 / numero2;
      } else {
        resultadoFinal = 'Erro: Não existe divisão por zero.';
      }
    }
  }

  // 4. SAÍDA DE DADOS
  // Enviamos o resultado final de volta para a tela (na div ou span com id 'resultado')
  document.getElementById('resultado').textContent = 'Resultado: ' + resultadoFinal;
}


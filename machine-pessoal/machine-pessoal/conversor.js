 // função para converter os valores
        function converter() {
            var valorEntrada = inputValue.value; // obtém o valor de entrada
            var valorBase = inputBase.value; // obtém a base de entrada

            // valida a entrada de acordo com a base selecionada
            if (!validarEntrada(valorEntrada, valorBase)) {
                alert('Por favor, insira um número válido para a base selecionada.');
                return;
            }

            // converte o valor para decimal, com base na base de entrada selecionada
            var decimalValue = parseInt(valorEntrada, valorBase === 'hexadecimal' ? 16 : valorBase === 'octal' ? 8 : valorBase === 'binario' ? 2 : 10);

            var outputHTML = ''; // inicializa a variável para armazenar o html de saída

            // verifica se cada opção de conversão está selecionada e adiciona o resultado ao html de saída
            if (convertDecimal.checked) {
                output.style.display = 'block'; // exibe a saída
                outputHTML += `<p>Decimal: ${decimalValue}</p>`; // adiciona o resultado ao html
            }
            if (convertHexadecimal.checked) {
                output.style.display = 'block'; // exibe a saída
                outputHTML += `<p>Hexadecimal: ${decimalValue.toString(16).toUpperCase()}</p>`; // converte para hexadecimal e adiciona ao html
            }
            if (convertOctal.checked) {
                output.style.display = 'block'; // exibe a saída
                outputHTML += `<p>Octal: ${decimalValue.toString(8)}</p>`; // converte para octal e adiciona ao html
            }
            if (convertBinario.checked) {
                output.style.display = 'block'; // exibe a saída
                outputHTML += `<p>Binário: ${decimalValue.toString(2)}</p>`; // converte
            }
            output.innerHTML = outputHTML; // atualiza o conteúdo da saída com o html gerado
        }

        // Função para validar a entrada de acordo com a base selecionada
        function validarEntrada(valorEntrada, valorBase) {

            var validChars = ''; // String para armazenar os caracteres válidos

            // Determina os caracteres válidos com base na base selecionada
            if (valorBase === 'decimal') {
                validChars = '0123456789'; // Para base decimal, são válidos os dígitos de 0 a 9
            } else if (valorBase === 'hexadecimal') {
                validChars = '0123456789ABCDEFabcdef'; // Para base hexadecimal, são válidos os dígitos de 0 a 9 e as letras de A a F
            } else if (valorBase === 'octal') {
                validChars = '01234567'; // Para base octal, são válidos os dígitos de 0 a 7
            } else if (valorBase === 'binario') {
                validChars = '01'; // Para base binária, são válidos os dígitos 0 e 1
            }

            // Verifica se cada caractere da entrada está presente na lista de caracteres válidos
            for (var i = 0; i < valorEntrada.length; i++) {
                if (validChars.indexOf(valorEntrada[i]) == -1) { // Se o caractere não for encontrado na lista de caracteres válidos
                    return false; // Retorna falso indicando que a entrada é inválida
                }
            }
            return true; // Retorna verdadeiro indicando que a entrada é válida
        }
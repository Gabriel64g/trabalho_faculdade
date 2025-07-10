#include <stdio.h>
#include <ctype.h>  // Para usar tolower()

int main() {
    char frase1[201], frase2[201];  // Buffer de até 200 caracteres + '\0'
    int iguais = 1; // Assume que são iguais até provar o contrário
    int i = 0;

    // Lê as duas frases
    fgets(frase1, sizeof(frase1), stdin);
    fgets(frase2, sizeof(frase2), stdin);

    // Remove o '\n' do final se houver
    while (frase1[i] != '\0') {
        if (frase1[i] == '\n') {
            frase1[i] = '\0';
            break;
        }
        i++;
    }

    i = 0;
    while (frase2[i] != '\0') {
        if (frase2[i] == '\n') {
            frase2[i] = '\0';
            break;
        }
        i++;
    }

    // Compara caractere por caractere
    for (i = 0; frase1[i] != '\0' && frase2[i] != '\0'; i++) {
        if (tolower(frase1[i]) != tolower(frase2[i])) {
            iguais = 0;
            break;
        }
    }

    // Verifica se uma das frases é maior que a outra
    if (frase1[i] != '\0' || frase2[i] != '\0') {
        iguais = 0;
    }

    // Exibe o resultado
    if (iguais) {
        printf("As frases sao iguais\n");
    } else {
        printf("As frases sao diferentes\n");
    }

    return 0;
}

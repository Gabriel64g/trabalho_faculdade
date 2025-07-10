#include <stdio.h>
#include <stdlib.h>  // Para alocar memória dinamicamente

int main() {
    int N;
    scanf("%d", &N);
    if (N <= 0) {
        printf("Tamanho invalido.\n");
        return 1;
    }
    int numeros[N];
    char caracteres[N + 1];
    for (int i = 0; i < N; i++) {
        scanf("%d", &numeros[i]);
    }
    for (int i = 0; i < N; i++) {
        caracteres[i] = (char)numeros[i];
    }
    caracteres[N] = '\0';
    printf("%s\n", caracteres);
    return 0;
}

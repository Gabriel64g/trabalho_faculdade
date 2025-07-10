#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
	float nulo, branco, valido;
	int total;
	
	scanf("%i", &total);
	scanf("%f", &branco);
	scanf("%f", &nulo);
	valido = total-branco-nulo;
	printf("Total de votos validos: %.0f\n", valido);
	printf("----------------------------\n");
	printf("Votos validos: %.2f%%\n", ((valido*100)/total));
	printf("Votos brancos: %.2f%%\n", ((branco*100)/total));
	printf("Votos nulos: %.2f%%\n", ((nulo*100)/total));
}
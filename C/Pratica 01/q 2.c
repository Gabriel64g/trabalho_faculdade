#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
	float a, result, percent;
	
	scanf("%f", &a);
	scanf("%f", &percent);
	result = (a*(percent/100));
	printf("Valor do reajuste: %.2f\n", result);
	printf("Valor do produto reajustado: %.2f", result+a);
	
}
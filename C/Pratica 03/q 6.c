#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(int argc, char *argv[]) {
	double x1, x2, x3, maior;
	
	scanf("%lf", &x1);
	maior=x1;
	scanf("%lf", &x2);
	if(maior < x2){
		maior = x2;
	}
	scanf("%lf", &x3);
	if(maior < x3){
		maior = x3;
	}
	printf("Maior Salario: R$ %.2lf", maior);

}
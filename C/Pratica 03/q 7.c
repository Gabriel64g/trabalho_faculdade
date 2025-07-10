#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(int argc, char *argv[]) {
	int idade, doar;
	double peso;
	char genero;
	
	scanf("%i", &idade);
	if(idade >= 18 && idade <= 72){
		scanf("%lf", &peso);
		if(peso >= 42){
			scanf(" %c", &genero);
			if(genero == 'm' || genero == 'f'){
				scanf("%i", &doar);
				if((genero == 'm' && doar <= 3) ||(genero == 'f' && doar <= 4)){
					printf("Pode ser doador");
				}else{
					printf("Nao pode ser doador");
				}
			}else{
				printf("Genero invalido");
			}
		}else{
			printf("Nao pode ser doador");
		}
	}else{
		printf("Nao pode ser doador");
	}
}
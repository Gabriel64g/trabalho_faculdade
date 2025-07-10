#include <stdio.h>
#include <stdlib.h>


int main(int argc, char *argv[]) {
	int x, y, z, w;
	
	scanf("%i", &x);
	scanf("%i", &y);
	scanf("%i", &z);
	scanf("%i", &w);
	if(x==y||z!=w){
		printf("Resultado: Ao menos uma expressão é VERDADEIRA");
	}
	else{
		printf("Resultado: Todas as expressões são FALSAS");
	}
	
}
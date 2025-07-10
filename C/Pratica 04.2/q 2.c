#include <stdio.h>

int main(int argc, char *argv[]) {
	int x, i, cont;
	scanf("%i", &x);
	if(x>=0){
		for(i=0; i<=x;i++){
			cont++;
			printf("%i ", i);
		}
	}else{
		printf("Nao existem numeros naturais nesse intervalo!");
	}
}
	
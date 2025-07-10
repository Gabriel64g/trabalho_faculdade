#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(int argc, char *argv[]) {
	int x;
	
	scanf("%i", &x);
	
	if(x>=1 && x <=3){
		printf("Primeiro trimestre");
	}
	else if(x>=4 && x <=6){
		printf("Segundo trimestre");
	}
	else if(x>=7 && x <=9){
		printf("Terceiro trimestre");
	}
	else if(x>=10 && x <=12){
		printf("Quarto trimestre");
	}
	else{printf("Mes invalido");
	}
}
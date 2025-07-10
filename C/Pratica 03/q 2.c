#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(int argc, char *argv[]) {
	int x, qtd;
	double soma;
	
	scanf("%i", &x);
	scanf("%i", &qtd);
	
	if(x>=1 && x <=5){
		switch(x){
			case 1:
				soma = 4;
				break;
			case 2:
				soma = 4.50;
				break;
			case 3:
				soma = 5;
				break;
			case 4:
				soma = 2;
				break;
			case 5:
				soma = 1.50;
				break;
	    }
	    printf("Total: R$ %.2lf", soma*qtd);
	}
	else{printf("Codigo invalido");
	}
	
}
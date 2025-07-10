#include <stdio.h>
#include <stdlib.h>


int main(int argc, char *argv[]) {
	int a;
	
	scanf("%i", &a);
	
	if(a>=18 && a <= 65){
		printf("Idade valida");
	}
	else{
		printf("Idade invalida");
	}
	
}
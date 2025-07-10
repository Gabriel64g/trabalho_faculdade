#include <stdio.h>
#include <stdlib.h>


int main(int argc, char *argv[]) {
	int a;
	
	scanf("%i", &a);

	
	if((a % 4 == 0 && a % 100 != 0)||(a % 100 == 0 && a % 400 == 0)){
		printf("Ano bissexto");
	}
	else{
		printf("Ano regular");
	}
	
}
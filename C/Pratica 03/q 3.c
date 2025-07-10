#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(int argc, char *argv[]) {
	char x;
	
	scanf("%c", &x);
	
	if(x == 'A' || x == 'a'){
		printf("Excelente! Parabens!");
	}
	else if(x == 'b' || x == 'B' || x == 'c' || x == 'C'){
		printf("Voce foi bem.");
	}
	else if(x == 'd' || x == 'D'){
		printf("Foi por muito pouco!");
	}
	else if(x == 'f' || x == 'F'){
		printf("Estudar mais na proxima.");
	}
    else{
	printf("Valor invalido.");
	}
}
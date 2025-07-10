#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(int argc, char *argv[]) {
	int x;
	
	scanf("%i", &x);
	
	if(x % 2 == 0){
		printf("Par!");
	}
	else{printf("Impar!");
	}
}
#include <stdio.h>
#include <stdlib.h>


int main(int argc, char *argv[]) {
	int a, b, c, d;
	
	scanf("%i", &a);
	scanf("%i", &b);
	scanf("%i", &c);
	scanf("%i", &d);
	if(a>b&&c<d){
		printf("Valores aprovados");
	}
	else{
		printf("Valores reprovados");
	}
	
}
#include <stdio.h>
#include <stdlib.h>


int main(int argc, char *argv[]) {
	double a, b, c;
	
	scanf("%lf", &a);
	scanf("%lf", &b);
	scanf("%lf", &c);
	
	if((a+b) >c && (a+c) > b && (b+c) > a){
		printf("É possível formar um triângulo!");
	}
	else{
		printf("Não é possível formar um triângulo!");
	}
	
}
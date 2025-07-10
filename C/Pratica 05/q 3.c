#include <stdio.h>

int main(int argc, char *argv[]) {
	int x;
	scanf("%i", &x);
	double a[x], b;
	for(int i = 0; i < x; i++){
		scanf("%lf", &b);
		a[i]= b;
	}
	for(int i = 0; i < x; i++){
		printf("V[%i] = %.1f\n", i, a[i]);
	}
	for(int i = x-1; i >= 0; i--){
		printf("V[%i] = %.1f\n", i, a[i]);
	}
}
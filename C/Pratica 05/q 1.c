#include <stdio.h>

int main(int argc, char *argv[]) {
	int x;
	scanf("%i", &x);
	float a[x];
	float b, c;
	for(int i = 0; i < x; i++){
		scanf("%f", &b);
		a[i]= b;
	}
	scanf("%f", &c);
	for(int i = 0; i < x; i++){
		if(a[i]<c){
			printf("V[%i] = %.2f\n", i, a[i]);
		}
	}
}
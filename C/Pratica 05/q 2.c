#include <stdio.h>

int main(int argc, char *argv[]) {
	int x, b;
	scanf("%i", &x);
	int a[x];
	for(int i = 0; i < x; i++){
		scanf("%i", &b);
		a[i]= b;
	}
	for(int i = 0; i < x; i++){
		if(a[i]%2==0){
			printf("V[%i] = %i\n", i, a[i]);
		}
	}
}
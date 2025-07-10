#include <stdio.h>

int main(int argc, char *argv[]) {
	int x;
	int cont = 0;
	scanf("%i", &x);
	int a[x], b[x], c;
	for(int i = 0; i < x; i++){
		scanf("%i", &c);
		a[i] = c;
	}
	for(int i = 0; i < x; i++){
		scanf("%i", &c);
		b[i] = c;
	}
	for(int i = 0; i < x; i++){
		for(int k = 0; k < x; k++){
			if(a[i] == b[k]){
				cont++;
			}
		}
	}
	printf("Quantidade de elementos iguais: %i", cont);
	
}
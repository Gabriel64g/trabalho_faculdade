#include <stdio.h>

int main(int argc, char *argv[]) {
	int x, mat [3][3];
	for(int i = 0; i < 3; i++){
		for(int k = 0; k < 3; k++){
			scanf("%i", &x);
			mat[i][k] = x;
		}
	}
	for(int i = 0; i < 3; i++){
		for(int k = 0; k < 3; k++){
			printf("%i ", mat[k][i]);
		}
		printf("\n");
	}
}

#include <stdio.h>

int main(int argc, char *argv[]) {
	int x;
	double b;
	scanf("%i", &x);
	double mat [x][x];
	for(int i = 0; i < x; i++){
		for(int k = 0; k < x; k++){
			scanf("%lf", &b);
			mat[i][k] = b;
		}
	}
	for(int i = 0; i < x; i++){
		for(int k = 0; k < x; k++){
			mat[i][k] = mat[i][k]*2;
		}
	}
	for(int i = 0; i < x; i++){
		for(int k = 0; k < x; k++){
			printf("%.1lf " , mat[i][k]);
		}
		printf("\n");
	}
}

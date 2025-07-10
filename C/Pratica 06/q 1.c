#include <stdio.h>

int main(int argc, char *argv[]) {
	int x, b, maior, menor;
	double matrix;
	scanf("%i", &x);
	int mat [x][x];
	menor = 0;
	maior = 0;
	for(int i = 0; i < x; i++){
		for(int k = 0; k < x; k++){
			scanf("%i", &b);
			mat[i][k] = b;
			if(menor == 0){
			    menor = b;
			}else{
			  if(maior < b){
    				maior = b;
    			}
    			if(b< menor){
    				menor = b;
    			}  
			}
			
		}
		
	}
	for(int i = 0; i < x; i++){
	    matrix = 0;
		for(int k = 0; k < x; k++){
			matrix = matrix + mat[i][k];
		}
		printf("Media da linha %i: %.2lf\n", i+1, matrix/x);
	}
	printf("Menor valor: %i\n", menor);
	printf("Maior valor: %i\n", maior);
}

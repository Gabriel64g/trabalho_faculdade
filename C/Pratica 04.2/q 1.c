#include <stdio.h>

int main(int argc, char *argv[]) {
	int x = 0, i = 0, k = 0, cont = 0;
	scanf("%i", &x);
		if(x > 0){
			
			for(i = 1; i < x; i++){
			    cont = 0;
				for(k = 1; k< x; k++){
					if(i%k==0){
						cont++;
					}
				}
				if(cont == 2){
					printf("%i\n", i);
				}
			}
			}else{
				printf("Numeros primos inexistentes!\n");
			}
	}

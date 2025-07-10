#include <stdio.h>

int main(int argc, char *argv[]) {
	int x, n;
	int i = 1;
	
	while(n<1){
		scanf("%i", &x);
		if(x>5 && x<200){
			while(i<=x){
				if(i%2==0){
					printf("%i^2 = %i\n", i, (i*i));
				}
				i++;
				n++;
			}
		}else{
			printf("Valor invalido! Tente novamente!\n");
		}
	}
}
#include <stdio.h>

int main(int argc, char *argv[]) {
	int x, n;
	int i = 1;
	
	while(n<1){
		scanf("%i", &x);
		if(x>2 && x<1000){
			while(i<=10){
				printf("%i X %i = %i\n", i, x, (x*i));
				i++;
				n++;
			}
		}else{
			printf("Valor invalido! Tente novamente!\n");
		}
	}
	

}
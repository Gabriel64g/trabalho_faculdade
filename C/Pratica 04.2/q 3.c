#include <stdio.h>

int main(int argc, char *argv[]) {
	int x = 1;
	int a = 0;
	int b = 0;
	int c = 0;
	int d = 0;
	int cont = 0;
	
	while(x!=0){
		scanf("%i", &x);
		if(x>=0&&x<5){
				switch (x){
					case 1:
						a++;
						break;
					case 2:
						b++;
						break;
					case 3:
						c++;
						break;
					case 4:
						d++;
						break;
				}
				if(x!= 0){
				    cont++;
				}
		}else{
			printf("Codigo invalido! Tente novamente.\n");
		}

	}
	printf("Total de votos.............: %i\n", cont);
	printf("Total de votos 1 - Mary....: %i\n", a);
	printf("Total de votos 2 - Joe.....: %i\n", b);
	printf("Total de votos 3 - nulos...: %i\n", c);
	printf("Total de votos 4 - brancos.: %i", d);
}
	
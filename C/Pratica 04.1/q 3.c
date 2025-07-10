#include <stdio.h>

int main(int argc, char *argv[]) {
	int x, i, k;
	scanf("%i", &x);
	for(i = 1; i <= x; i++){
		for(k = 1; k <= x; k++){
			if(k<=i){
				printf("- ");
			}else{
				printf("%i ", i);
			}
		}
		printf("\n");
	}
}
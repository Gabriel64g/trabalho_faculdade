#include <stdio.h>

int main(int argc, char *argv[]) {
	double x, media, i;
	
	for(i=0;i<6;i++){
		scanf("%lf", &x);
		media = media + x;
	}
	printf("Media Semestral=R$ %.2lf\n", media/6);
}	
#include <stdio.h>

int main(int argc, char *argv[]) {
	int x, i;
	double y, pagar, receber, saldo;
	scanf("%i", &x);
	for(i = 0; i < x; i++){
		scanf("%lf", &y);
		if(y<0){
			pagar = pagar + y;
		}else{
			receber = receber + y;
		}
	}
	saldo = receber + pagar;
	printf("Pagar: R$ %.2lf\n", pagar);
	printf("Receber: R$ %.2lf\n", receber);
	printf("Saldo: R$ %.2lf\n", saldo);
}
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
	double tarifa, imposto, servico, total;
	int consumo;
	
	scanf("%i", &consumo);
	scanf("%lf", &tarifa);
	scanf("%lf", &imposto);
	scanf("%lf", &servico);
	total = ((consumo*tarifa)+imposto+servico);
	printf("Dados do faturamento:\n");
	printf("Consumo............:%i kWh\n", consumo);
	printf("Tarifa (R$)........:%.3lf\n", tarifa);
	printf("Valor consumo (R$).:%.2lf\n", tarifa*consumo);
	printf("Taxas e impostos...:%.2lf\n", imposto);
	printf("Servicos...........:%.2lf\n", servico);
	printf("TOTAL (R$).........:%.2lf", total);
}
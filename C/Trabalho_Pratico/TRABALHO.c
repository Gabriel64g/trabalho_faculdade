#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_ITENS 10
#define QTD_PRODUTOS 5

int main() {
    int codigos[] = {101, 102, 103, 104, 105};
    char nomes[][20] = {"Arroz", "Feijao", "Macarrao", "Farinha", "Acucar"};
    float precos[] = {5.5, 7.2, 4.0, 3.8, 2.5};

    float carrinho[MAX_ITENS][3]; // [código, quantidade, subtotal]
    int total_itens = 0;
    char opcao;

    printf("LISTA DE PRODUTOS \n");
    for (int i = 0; i < QTD_PRODUTOS; i++) {
        printf("Código: %d\tNome: %-10s\tPreço: R$ %.2f\n", codigos[i], nomes[i], precos[i]);
    }

    do {
        if (total_itens >= MAX_ITENS) {
            printf("Carrinho cheio! Maximo de %d itens.\n", MAX_ITENS);
            break;
        }

        printf("\nDeseja adicionar um produto ao carrinho? (S/N): ");
        scanf(" %c", &opcao);

        if (opcao == 'S' || opcao == 's') {
            int codigo, index = -1, quantidade;
            
            printf("Digite o código do produto: ");
            scanf("%d", &codigo);

            // Verifica se o código existe
            for (int i = 0; i < QTD_PRODUTOS; i++) {
                if (codigo == codigos[i]) {
                    index = i;
                    break;
                }
            }

            if (index == -1) {
                printf("Código inválido!\n");
                continue;
            }

            printf("Digite a quantidade: ");
            scanf("%d", &quantidade);

            float subtotal = precos[index] * quantidade;

            // Armazena no carrinho
            carrinho[total_itens][0] = codigo;
            carrinho[total_itens][1] = quantidade;
            carrinho[total_itens][2] = subtotal;

            total_itens++;

            printf("Produto adicionado ao carrinho com sucesso!\n");
        }

    } while ((opcao == 'S' || opcao == 's'));

    // Imprime nota fiscal
    float total_geral = 0;
    printf("\n\n========== NOTA FISCAL ==========\n");
    printf("Produto\t\tQtd\tPreço\tSubtotal\n");

    for (int i = 0; i < total_itens; i++) {
        int codigo = (int)carrinho[i][0];
        int index = -1;

        // Localiza o índice do produto
        for (int j = 0; j < QTD_PRODUTOS; j++) {
            if (codigo == codigos[j]) {
                index = j;
                break;
            }
        }

        if (index != -1) {
            int qtd = (int)carrinho[i][1];
            float preco = precos[index];
            float subtotal = carrinho[i][2];
            total_geral += subtotal;

            printf("%-10s\t%d\t%.2f\t%.2f\n", nomes[index], qtd, preco, subtotal);
        }
    }

    printf("----------------------------------------\n");
    printf("TOTAL GERAL:\t\t\tR$ %.2f\n", total_geral);
    printf("========================================\n");

    return 0;
}

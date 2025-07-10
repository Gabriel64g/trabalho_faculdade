#include <stdio.h>

int main(int argc, char *argv[]) {
	char testo [100];
	scanf(" %[^\n]s", testo);
	for(int i = 0; i < 100; i++){
	    if(testo[i]=='\0'){
	        printf("A string digitada tem %i caracteres", i);
	        break;
	    }
	}
}

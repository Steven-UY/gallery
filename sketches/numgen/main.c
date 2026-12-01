#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <time.h>
#include <string.h>

#ifdef __EMSCRIPTEN__
#include <emscripten.h>
#else
#define EMSCRIPTEN_KEEPALIVE //no-op outside the browser
#endif

//3:2 like the photo, so the grid lines up with the image
#define W 60
#define H 40

int state[H][W];
int next[H][W];

//with this we need
void render(void){
    for (size_t j = 0; j < H; j++){
        for(size_t i = 0; i < W; i ++){
            if(!state[j][i])
                printf("%c", ' ');
            else
                printf("%d", state[j][i]);
        }
        printf("\n");
    }
}


//clears the grid and seeds a single cell in the middle
EMSCRIPTEN_KEEPALIVE
void init(void){
    memset(state, 0, sizeof(int) * W * H);
    state[H / 2][W / 2] = 1; //initial value, centre of the grid
    //copying the bytes from current to next state
    memcpy(next, state, sizeof(int) * W * H);
}

//structure here is for visual aid largely pretty much
const int moves[8][2] = {
    {-1, -1}, {-1, 0}, {-1, 1},
    {0, -1},         {0, 1},
    {1, -1}, {1, 0}, {1, 1}
};


void update(void){
    for (size_t j = 0; j < H; j++){
        for (size_t i = 0; i < W; i++){
            if(state[j][i]){
                const int *move = moves[rand() % 8];
                int nj = j + move[0];
                int ni = i + move[1];

                //in bounds we fill with 1
                if (nj >= 0 && nj < H && ni >= 0 && ni < W){
                    next[j][i] = 1; //empty
                    next[nj][ni]++; //moving
                }
            }
        }
    }
    memcpy(state, next, sizeof(int) * W * H);
}

//1 once every cell has been reached
int full(void){
    for (size_t j = 0; j < H; j++)
        for (size_t i = 0; i < W; i++)
            if (!state[j][i]) return 0;
    return 1;
}

//--- what the p5 sketch calls ---
EMSCRIPTEN_KEEPALIVE void sim_seed(unsigned s){ srand(s); }
EMSCRIPTEN_KEEPALIVE int  sim_width(void){ return W; }
EMSCRIPTEN_KEEPALIVE int  sim_height(void){ return H; }
EMSCRIPTEN_KEEPALIVE int  sim_get(int j, int i){ return state[j][i]; }
//advances one generation; returns 1 when the grid is full
EMSCRIPTEN_KEEPALIVE int  sim_step(void){ update(); return full(); }


#ifndef __EMSCRIPTEN__
void clear_term(void){
    usleep(500000);
    system("clear"); //clear command in terminal
}

int main(void){
    srand(time(NULL));
    init();

    //infinite loop not an issue since memory is bound
    while (1){
        clear_term();
        render();
        update();
        if (full()) init(); //start over from the middle
    }
    return 0;
}
#endif

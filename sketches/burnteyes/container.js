class Container {

    constructor(x, y, cols, rows, label){

        this.cols = cols;
        this.rows = rows;
        this.width = this.cols * Brick.size;
        this.height = this.rows * Brick.size;
        this.x = x - this.width/2;
        this.y = y - this.height/2;
        this.bricks = [];
        this.label = label;

        for (let i = 0; i < this.cols; i++){
          this.bricks[i] = [] 
          for (let j = 0; j < this.rows; j++){
            this.bricks[i][j] = new Brick(this.x + Brick.size/2 + i* Brick.size, this.y + Brick.size/2 + j* Brick.size);
          }
        }
    }
    
    display(d) {
        push();
        noStroke();
        rectMode(CORNER);
        fill(0);
        rect(this.x, this.y, this.width, this.height);
        fill(180);          // same look as white at 180 opacity on the black box
        stroke(180);        // outline in the same color thickens the letters
        strokeWeight(0.5);
        textFont("seismic-latin-variable");
        textAlign(CENTER, CENTER);
        text(this.label, this.x + this.width / 2, this.y + this.height / 2);
        pop();

        for (let i=0; i < this.cols; i++){
          for (let j=0; j < this.rows; j++){
            this.bricks[i][j].display(d);
        }
      }
   }
}

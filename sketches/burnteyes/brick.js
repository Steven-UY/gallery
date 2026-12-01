class Brick {
   static size = 10;
   static offset = 4;

    constructor(x, y){
        this.x = x;
        this.y = y;
        this.angle = 0;
        this.color = 0;
    }
    display(d){
        noFill();
        stroke(this.color);
        strokeWeight(1.5);
        push();
        this.move(d);
        translate(this.x, this.y); 
        rotate(this.angle);
        rect(0, 0, Brick.size - Brick.offset, Brick.size - Brick.offset);
        pop();
    }
    
    move(d){
       let distance = dist(mouseX / S, mouseY / S, this.x, this.y)
       if (distance <= d){
        this.angle += 1;
       }
       else{
         if(this.angle > 0 && this.angle <=50){
            this.angle += 1;
         }
         else if (this.angle > 50){
            this.angle = 0;
         }
         else{
            this.color = random(255);
         }
       }
     }
   }

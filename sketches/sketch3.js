function sketch3(p) {
    class Element {
        constructor(x, y, size) {
            this.x = x + size / 2;
            this.y = y + size / 2;
            this.size = size;
            this.angle = 0;
            this.offset = 4;
            this.stroke = 70;
        }

        display() {
            p.noFill();
            p.stroke(this.stroke);

            p.push();
            p.rectMode(p.CENTER);
            p.translate(this.x, this.y);
            p.rotate(this.angle);
            if (this.angle > 0 && this.angle < 45) {
                // draw rectangle
                p.rect(0, 0, this.size - this.offset, this.size - this.offset);
            } else {
                // draw x
                let margin = -this.size / 2;
                p.line(
                    margin + this.offset / 2,
                    margin + this.offset / 2,
                    margin + this.size - this.offset / 2,
                    margin + this.size - this.offset / 2,
                );
                p.line(
                    margin + this.size - this.offset / 2,
                    margin + this.offset / 2,
                    margin + this.offset / 2,
                    margin + this.size - this.offset / 2,
                );
            }
            p.pop();
        }

        move() {
            if (0 < this.angle && this.angle < 90) {
                this.angle += 2;
                if (this.stroke > 70) {
                    this.stroke -= 3;
                }
            } else {
                this.stroke = 70;
                this.angle = 0;
            }
            if (p.pmouseX - p.mouseX == 0 && p.pmouseY - p.mouseY == 0) {
                return;
            }

            let distance = p.dist(p.mouseX, p.mouseY, this.x, this.y);
            if (distance < 3 * this.size) {
                this.angle += 2;
                this.stroke = 255;
            } else {
            }
        }
    }

    let elements = [];
    let rows, cols, size;
    let offset;

    p.setup = function setup() {
        p.createCanvas(400, 400).parent('sketch3');
        p.angleMode(p.DEGREES);

        size = 10;
        rows = p.width / size;
        cols = p.height / size;
        offset = 1;

        for (let i = 0; i < rows; i++) {
            elements[i] = [];
            for (let j = 0; j < cols; j++) {
                elements[i][j] = new Element(i * size, j * size, size);
            }
        }
    };

    p.draw = function draw() {
        p.background(0);

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                elements[i][j].move();
                elements[i][j].display();
            }
        }
    };
}

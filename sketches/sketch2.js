function sketch2(p) {
    class Element {
        constructor(x, y, size) {
            this.x = x + size / 2;
            this.y = y + size / 2;
            this.size = size;
            this.angle = 0;
        }

        display() {
            p.push();
            p.rectMode(p.CENTER);
            p.translate(this.x, this.y);
            p.rotate(this.angle);
            p.rect(0, 0, this.size, this.size);
            p.pop();
        }

        move() {
            if (0 < this.angle && this.angle < 90) {
                this.angle += 1;
                return;
            }
            if (p.pmouseX - p.mouseX == 0 && p.pmouseY - p.mouseY == 0) {
                return;
            }

            let distance = p.dist(p.mouseX, p.mouseY, this.x, this.y);
            if (distance < this.size) {
                this.angle += 1;
            } else {
                this.angle = 0;
            }
        }
    }

    let elements = [];
    let rows, cols, size;

    p.setup = function setup() {
        // windowWidth, windowHeight
        p.createCanvas(400, 400).parent('sketch2');
        p.angleMode(p.DEGREES);

        size = 50;
        rows = p.width / size;
        cols = p.height / size;

        for (let i = 0; i < rows; i++) {
            elements[i] = [];
            for (let j = 0; j < cols; j++) {
                elements[i][j] = new Element(i * size, j * size, size);
            }
        }
    };

    p.draw = function draw() {
        p.background(200);

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                elements[i][j].move();
                elements[i][j].display();
            }
        }
    };
}
